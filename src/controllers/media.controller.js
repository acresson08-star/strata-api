import prisma from '../lib/prisma.js'
import path from 'path'
import fs from 'fs'

export async function getAll(req, res) {
  const medias = await prisma.media.findMany({
    orderBy: { createdAt: 'desc' },
  })
  res.json(medias)
}

export async function upload(req, res) {
  if (!req.file) return res.status(400).json({ message: 'Aucun fichier reçu' })

  const media = await prisma.media.create({
    data: {
      filename: req.file.originalname,
      url:      `/uploads/${req.file.filename}`,
      mimeType: req.file.mimetype,
      size:     req.file.size,
    },
  })

  res.status(201).json(media)
}

export async function remove(req, res) {
  const media = await prisma.media.findUnique({ where: { id: req.params.id } })
  if (!media) return res.status(404).json({ message: 'Média introuvable' })

  const filepath = path.join(process.cwd(), media.url)
  if (fs.existsSync(filepath)) fs.unlinkSync(filepath)

  await prisma.media.delete({ where: { id: req.params.id } })
  res.json({ message: 'Média supprimé' })
}