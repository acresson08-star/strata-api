import prisma from '../lib/prisma.js'
import slugify from 'slugify'

export async function getAll(req, res) {
  const { page = 1, limit = 10, category, status } = req.query

  const where = {}
  if (category) where.category = { slug: category }
  if (status)   where.status = status.toUpperCase()

  const [articles, total] = await Promise.all([
    prisma.article.findMany({
      where,
      skip: (page - 1) * limit,
      take: Number(limit),
      orderBy: { publishedAt: 'desc' },
      include: {
        author:   { select: { id: true, name: true } },
        category: { select: { id: true, name: true, slug: true } },
        tags:     { select: { id: true, name: true } },
      },
    }),
    prisma.article.count({ where }),
  ])

  res.json({ articles, total, page: Number(page), limit: Number(limit) })
}

export async function getBySlug(req, res) {
  const article = await prisma.article.findUnique({
    where: { slug: req.params.slug },
    include: {
      author:   { select: { id: true, name: true } },
      category: { select: { id: true, name: true, slug: true } },
      tags:     { select: { id: true, name: true } },
    },
  })
  if (!article) return res.status(404).json({ message: 'Article introuvable' })
  res.json(article)
}

export async function getById(req, res) {
  const article = await prisma.article.findUnique({
    where: { id: req.params.id },
    include: {
      author:   { select: { id: true, name: true } },
      category: { select: { id: true, name: true, slug: true } },
      tags:     { select: { id: true, name: true } },
    },
  })
  if (!article) return res.status(404).json({ message: 'Article introuvable' })
  res.json(article)
}

export async function create(req, res) {
  const { title, content, excerpt, coverImage, category, tags, status } = req.body

  const slug = slugify(title, { lower: true, strict: true })

  const article = await prisma.article.create({
    data: {
      title,
      slug,
      content,
      excerpt,
      coverImage,
      status:      status?.toUpperCase() || 'DRAFT',
      publishedAt: status === 'published' ? new Date() : null,
      author:      { connect: { id: req.user.id } },
      category:    category ? { connect: { slug: category } } : undefined,
      tags:        tags?.length
        ? { connectOrCreate: tags.map(name => ({
            where:  { name },
            create: { name },
          })) }
        : undefined,
    },
    include: {
      author:   { select: { id: true, name: true } },
      category: { select: { id: true, name: true, slug: true } },
      tags:     { select: { id: true, name: true } },
    },
  })

  res.status(201).json(article)
}

export async function update(req, res) {
  const { title, content, excerpt, coverImage, category, tags, status } = req.body

  const data = {
    content, excerpt, coverImage,
    status: status?.toUpperCase(),
  }

  if (title) {
    data.title = title
    data.slug  = slugify(title, { lower: true, strict: true })
  }

  if (status === 'published' || status === 'PUBLISHED') data.publishedAt = new Date()

  if (category !== undefined) {
    const categorySlug = typeof category === 'object' ? category?.slug : category
    data.category = categorySlug
      ? { connect: { slug: categorySlug } }
      : { disconnect: true }
  }

  if (tags !== undefined)
    data.tags = { set: [], connectOrCreate: tags.map(name => ({
      where:  { name },
      create: { name },
    })) }

  const article = await prisma.article.update({
    where: { id: req.params.id },
    data,
    include: {
      author:   { select: { id: true, name: true } },
      category: { select: { id: true, name: true, slug: true } },
      tags:     { select: { id: true, name: true } },
    },
  })

  res.json(article)
}

export async function remove(req, res) {
  await prisma.article.delete({ where: { id: req.params.id } })
  res.json({ message: 'Article supprimé' })
}

export async function toggleStatus(req, res) {
  const { status } = req.body
  const article = await prisma.article.update({
    where: { id: req.params.id },
    data:  {
      status:      status.toUpperCase(),
      publishedAt: status === 'published' ? new Date() : null,
    },
  })
  res.json(article)
}

export async function search(req, res) {
  const { q } = req.query
  if (!q) return res.json([])

  const articles = await prisma.article.findMany({
    where: {
      status: 'PUBLISHED',
      OR: [
        { title:   { contains: q, mode: 'insensitive' } },
        { excerpt: { contains: q, mode: 'insensitive' } },
        { content: { contains: q, mode: 'insensitive' } },
      ],
    },
    include: {
      author:   { select: { id: true, name: true } },
      category: { select: { id: true, name: true, slug: true } },
    },
    take: 20,
  })

  res.json(articles)
}

export async function stats(req, res) {
  const [published, drafts, categories, viewsAgg] = await Promise.all([
    prisma.article.count({ where: { status: 'PUBLISHED' } }),
    prisma.article.count({ where: { status: 'DRAFT' } }),
    prisma.category.count(),
    prisma.article.aggregate({ _sum: { views: true } }),
  ])
  res.json({
    published,
    drafts,
    categories,
    totalViews: viewsAgg._sum.views || 0,
  })
}

export async function incrementViews(req, res) {
  const article = await prisma.article.update({
    where: { id: req.params.id },
    data:  { views: { increment: 1 } },
    select: { views: true }
  })
  res.json(article)
}