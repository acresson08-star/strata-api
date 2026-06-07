import { PrismaClient } from '@prisma/client'
import bcrypt from 'bcryptjs'

const prisma = new PrismaClient()

async function main() {
  const password = await bcrypt.hash('admin1234', 10)

  const user = await prisma.user.upsert({
    where:  { email: 'admin@strata.media' },
    update: {},
    create: {
      email:    'admin@strata.media',
      password,
      name:     'Admin STRATA',
      role:     'ADMIN',
    },
  })

  const categories = await Promise.all([
    prisma.category.upsert({ where: { slug: 'actus' },      update: {}, create: { name: 'Actus',      slug: 'actus' } }),
    prisma.category.upsert({ where: { slug: 'chroniques' }, update: {}, create: { name: 'Chroniques', slug: 'chroniques' } }),
    prisma.category.upsert({ where: { slug: 'interviews' }, update: {}, create: { name: 'Interviews', slug: 'interviews' } }),
    prisma.category.upsert({ where: { slug: 'playlists' },  update: {}, create: { name: 'Playlists',  slug: 'playlists' } }),
    prisma.category.upsert({ where: { slug: 'dossiers' },   update: {}, create: { name: 'Dossiers',   slug: 'dossiers' } }),
  ])

  const articles = [
    {
      title: 'MJ Lenderman, le spleen et la guitare',
      slug: 'mj-lenderman-le-spleen-et-la-guitare',
      excerpt: 'Rencontre avec l\'un des songwriters les plus justes de sa génération. Entre folk nerveux et lyrics désabusés, MJ Lenderman trace sa route.',
      coverImage: 'https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=1200',
      status: 'PUBLISHED',
      publishedAt: new Date('2026-05-28'),
      categorySlug: 'interviews',
      tags: ['folk', 'indie', 'guitare'],
      content: `<h2>Une voix qui dérange</h2>
<p>Il y a des artistes qu'on reconnaît au premier accord. MJ Lenderman est de ceux-là. Depuis ses débuts autoproduits jusqu'à <em>Manning Fireworks</em>, son dernier album acclamé, le songwriter de 25 ans n'a cessé de raffiner une formule aussi simple qu'efficace : des mélodies qui traînent, des paroles qui piquent, et une guitare qui dit tout ce que les mots ne peuvent pas.</p>
<p>On l'a retrouvé en tournée européenne, dans les loges d'une salle parisienne, quelques heures avant de monter sur scène. Détendu, légèrement ailleurs — exactement comme dans ses chansons.</p>
<h2>L'album comme journal</h2>
<p>« Je n'ai jamais vraiment eu de méthode », commence-t-il en souriant. « J'enregistre des trucs sur mon téléphone, dans ma chambre, dans la voiture. Et à un moment, ça prend une forme. » Cette forme, sur <em>Manning Fireworks</em>, c'est celle d'un disque dense et généreux, taillé pour les grandes salles mais conçu dans l'intimité.</p>
<blockquote>« La meilleure chanson que j'aie jamais écrite, je l'ai enregistrée en dix minutes à trois heures du matin. »</blockquote>
<p>Les références sont multiples — Pavement, Built to Spill, un peu de Crazy Horse — mais jamais ostentatoires. Lenderman digère et recrache quelque chose qui lui appartient pleinement.</p>
<h2>La scène comme exutoire</h2>
<p>En live, le projet se transforme. La guitare prend plus de place, les arrangements s'étoffent, et Lenderman — timide en interview — devient une présence magnétique. « Sur scène, je ne pense plus. C'est le seul endroit où tout s'arrête. »</p>
<p>Une leçon de songwriter, livrée sans prétention. C'est peut-être ça, la marque des grands.</p>`,
    },
    {
      title: 'Waxahatchee — Tigers Blood',
      slug: 'waxahatchee-tigers-blood',
      excerpt: 'Un disque ample et intime. Katie Crutchfield signe son œuvre la plus accomplie, quelque part entre country douce et folk électrique.',
      coverImage: 'https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?w=1200',
      status: 'PUBLISHED',
      publishedAt: new Date('2026-05-25'),
      categorySlug: 'chroniques',
      tags: ['country', 'folk', 'album'],
      content: `<h2>Le retour de Katie Crutchfield</h2>
<p>Cinq albums en dix ans. Waxahatchee, c'est l'histoire d'une artiste qui s'est construite disque après disque, sans jamais trahir une ligne directrice : l'authenticité avant tout. <em>Tigers Blood</em> ne fait pas exception.</p>
<p>Enregistré en grande partie dans le Missouri avec le producteur Brad Cook, le disque s'ouvre sur « Three Sisters », une ballade country d'une sobriété désarmante. Dès les premières mesures, le ton est donné : on est loin du bruit du monde.</p>
<h2>L'architecture du silence</h2>
<p>Ce qui frappe d'emblée, c'est l'espace. Chaque instrument respire, chaque silence est habité. La production de Cook, fidèle à l'esthétique americana qu'il a affinée avec Bon Iver ou Hiss Golden Messenger, laisse les chansons exister sans les surcharger.</p>
<blockquote>« Je voulais que chaque chanson ressemble à une pièce dans laquelle on peut s'installer. »</blockquote>
<p>La voix de Crutchfield, plus posée que jamais, navigue entre confidence et proclamation. Sur « Burns Out at Midnight », elle atteint quelque chose de rare : une intensité contenue, prête à exploser sans jamais le faire.</p>
<h2>Un disque de saison</h2>
<p><em>Tigers Blood</em> est un disque de printemps tardif, de fins d'après-midi qui s'étirent. Il ne cherche pas à convaincre — il s'impose doucement, et reste longtemps.</p>`,
    },
    {
      title: 'Le retour surprise de The National',
      slug: 'le-retour-surprise-de-the-national',
      excerpt: 'Premier extrait du nouvel album. Le groupe de Cincinnati confirme qu\'il n\'a rien perdu de son sens du drame et de la mélancolie élégante.',
      coverImage: 'https://images.unsplash.com/photo-1459749411175-04bf5292ceea?w=1200',
      status: 'PUBLISHED',
      publishedAt: new Date('2026-05-22'),
      categorySlug: 'actus',
      tags: ['indie rock', 'the national', 'nouvel album'],
      content: `<h2>Ils sont de retour</h2>
<p>Sans crier gare, The National a mis en ligne un nouveau titre vendredi dernier. « Dreaming » — c'est son nom — dure cinq minutes et quarante secondes, et chacune d'entre elles rappelle pourquoi le groupe de Matt Berninger est l'un des plus importants de sa génération.</p>
<p>La basse hypnotique de Scott Devendorf ouvre le morceau sur un groove lent et obsédant. Les guitares arrivent progressivement, les cordes s'installent, et la voix de Berninger — ce baryton inimitable — prend enfin la parole.</p>
<h2>Le drame, toujours</h2>
<p>Lyriquement, on est en territoire familier : les regrets, le temps qui passe, une certaine façon d'être adulte sans vraiment y croire. Mais l'écriture semble plus directe, moins cryptique que sur <em>First Two Pages of Frankenstein</em>.</p>
<blockquote>« J'essaie d'écrire des chansons que je comprendrais si je les entendais pour la première fois. »</blockquote>
<p>Un nouvel album serait attendu pour l'automne. D'ici là, « Dreaming » tourne en boucle.</p>`,
    },
    {
      title: 'La country aujourd\'hui — entre héritage et renouveau',
      slug: 'la-country-aujourd-hui',
      excerpt: 'Entre héritage et renouveau, la country américaine traverse une période de transformations profondes. Panorama d\'un genre en pleine mutation.',
      coverImage: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=1200',
      status: 'PUBLISHED',
      publishedAt: new Date('2026-05-20'),
      categorySlug: 'dossiers',
      tags: ['country', 'dossier', 'americana'],
      content: `<h2>Nashville et ses fantômes</h2>
<p>La country a toujours été un genre paradoxal : profondément ancré dans une tradition orale et rurale, mais constamment tiraillé vers la modernité et le commerce. Aujourd'hui, cette tension n'a jamais été aussi visible — ni aussi fertile.</p>
<p>D'un côté, des artistes comme Zach Bryan, Lainey Wilson ou Tyler Childers rapatrient des valeurs esthétiques longtemps boudées par Nashville : l'authenticité des textes, la primauté de la mélodie, un rapport non médié à l'émotion.</p>
<h2>La nouvelle garde</h2>
<p>De l'autre, des voix comme Beyoncé avec <em>Cowboy Carter</em> ou Shaboozey interrogent les frontières raciales et culturelles d'un genre dont les origines sont bien plus métissées que son image ne le laisse croire.</p>
<blockquote>« La country n'a jamais été un genre blanc. Elle a toujours été un lieu de rencontre. »</blockquote>
<p>Ce dossier tente de cartographier ce mouvement : ses figures de proue, ses tensions internes, et ce qu'il dit d'une Amérique en train de se redéfinir.</p>
<h2>Vers une country globale ?</h2>
<p>En Europe, au Japon, en Australie, des scènes émergent qui s'approprient les codes du genre pour mieux les transformer. La country du XXIe siècle sera mondiale ou ne sera pas.</p>`,
    },
    {
      title: 'Explorer : 10 titres à découvrir ce mois-ci',
      slug: 'explorer-10-titresa-decouvrir',
      excerpt: 'Notre sélection du mois. Des pépites venues de tous horizons, pour élargir vos playlists et vos oreilles.',
      coverImage: 'https://images.unsplash.com/photo-1470225620780-dba8ba36b745?w=1200',
      status: 'PUBLISHED',
      publishedAt: new Date('2026-05-18'),
      categorySlug: 'playlists',
      tags: ['playlist', 'sélection', 'découverte'],
      content: `<h2>La sélection de mai</h2>
<p>Chaque mois, la rédaction de STRATA fouille les sorties, les recommandations et les coups de cœur pour vous proposer dix titres qui méritent votre attention. Ce mois-ci, un panorama éclectique, de la folk americana au post-punk dublinois.</p>
<h2>Les 10 titres</h2>
<p><strong>1. Mk.gee — Candy</strong> — Une pop hantée, produite avec une précision chirurgicale. Impossible à classer, impossible à oublier.</p>
<p><strong>2. Fontaines D.C. — Favourite</strong> — Le groupe dublinois en mode anthem. Grian Chatten n'a jamais semblé aussi habité.</p>
<p><strong>3. Adrianne Lenker — Sadness As A Gift</strong> — Une ballade acoustique d'une beauté presque insupportable.</p>
<p><strong>4. Kneecap — FINE ART</strong> — Du hip-hop irlandais en gaélique, politique et hilarant. Un phénomène.</p>
<p><strong>5. Charli XCX — 360</strong> — La pop telle qu'elle devrait toujours sonner : bizarre, addictive, parfaite.</p>
<p><strong>6. Mdou Moctar — Funeral For Justice</strong> — Du rock touareg électrique qui traverse le désert et les continents.</p>
<p><strong>7. Bill Callahan — Natural Information</strong> — Lent, profond, inévitable. Bill Callahan dans son état le plus pur.</p>
<p><strong>8. Amaarae — Angels In Tibet</strong> — Afropop futuriste venue de Accra. Une révélation.</p>
<p><strong>9. Sparklehorse — It's A Wonderful Life (Remaster)</strong> — Parce que certains disques méritent d'être redécouverts.</p>
<p><strong>10. Hand Habits — Clean Air</strong> — Folk minimaliste et maximaliste à la fois. Une contradiction magnifique.</p>`,
    },
    {
      title: 'MJ Lenderman, le spleen et la guitare',
      slug: 'mj-lenderman-le-sleen-et-la-guitare',
      excerpt: 'Rencontre avec l\'un des songwriters les plus justes de sa génération. Entre folk nerveux et lyrics désabusés, MJ Lenderman trace sa route.',
      coverImage: 'https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=1200',
      status: 'PUBLISHED',
      publishedAt: new Date('2026-05-28'),
      categorySlug: 'interviews',
      tags: ['folk', 'indie', 'guitare'],
      content: `<h2>Une voix qui dérange</h2>
<p>Il y a des artistes qu'on reconnaît au premier accord. MJ Lenderman est de ceux-là. Depuis ses débuts autoproduits jusqu'à <em>Manning Fireworks</em>, son dernier album acclamé, le songwriter de 25 ans n'a cessé de raffiner une formule aussi simple qu'efficace : des mélodies qui traînent, des paroles qui piquent, et une guitare qui dit tout ce que les mots ne peuvent pas.</p>
<p>On l'a retrouvé en tournée européenne, dans les loges d'une salle parisienne, quelques heures avant de monter sur scène. Détendu, légèrement ailleurs — exactement comme dans ses chansons.</p>
<h2>L'album comme journal</h2>
<p>« Je n'ai jamais vraiment eu de méthode », commence-t-il en souriant. « J'enregistre des trucs sur mon téléphone, dans ma chambre, dans la voiture. Et à un moment, ça prend une forme. » Cette forme, sur <em>Manning Fireworks</em>, c'est celle d'un disque dense et généreux, taillé pour les grandes salles mais conçu dans l'intimité.</p>
<blockquote>« La meilleure chanson que j'aie jamais écrite, je l'ai enregistrée en dix minutes à trois heures du matin. »</blockquote>
<p>Les références sont multiples — Pavement, Built to Spill, un peu de Crazy Horse — mais jamais ostentatoires. Lenderman digère et recrache quelque chose qui lui appartient pleinement.</p>
<h2>La scène comme exutoire</h2>
<p>En live, le projet se transforme. La guitare prend plus de place, les arrangements s'étoffent, et Lenderman — timide en interview — devient une présence magnétique. « Sur scène, je ne pense plus. C'est le seul endroit où tout s'arrête. »</p>
<p>Une leçon de songwriter, livrée sans prétention. C'est peut-être ça, la marque des grands.</p>`,
    },
    {
      title: 'Waxahatchee — Tigers Blood',
      slug: 'waxahatchee-tiges-blood',
      excerpt: 'Un disque ample et intime. Katie Crutchfield signe son œuvre la plus accomplie, quelque part entre country douce et folk électrique.',
      coverImage: 'https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?w=1200',
      status: 'PUBLISHED',
      publishedAt: new Date('2026-05-25'),
      categorySlug: 'chroniques',
      tags: ['country', 'folk', 'album'],
      content: `<h2>Le retour de Katie Crutchfield</h2>
<p>Cinq albums en dix ans. Waxahatchee, c'est l'histoire d'une artiste qui s'est construite disque après disque, sans jamais trahir une ligne directrice : l'authenticité avant tout. <em>Tigers Blood</em> ne fait pas exception.</p>
<p>Enregistré en grande partie dans le Missouri avec le producteur Brad Cook, le disque s'ouvre sur « Three Sisters », une ballade country d'une sobriété désarmante. Dès les premières mesures, le ton est donné : on est loin du bruit du monde.</p>
<h2>L'architecture du silence</h2>
<p>Ce qui frappe d'emblée, c'est l'espace. Chaque instrument respire, chaque silence est habité. La production de Cook, fidèle à l'esthétique americana qu'il a affinée avec Bon Iver ou Hiss Golden Messenger, laisse les chansons exister sans les surcharger.</p>
<blockquote>« Je voulais que chaque chanson ressemble à une pièce dans laquelle on peut s'installer. »</blockquote>
<p>La voix de Crutchfield, plus posée que jamais, navigue entre confidence et proclamation. Sur « Burns Out at Midnight », elle atteint quelque chose de rare : une intensité contenue, prête à exploser sans jamais le faire.</p>
<h2>Un disque de saison</h2>
<p><em>Tigers Blood</em> est un disque de printemps tardif, de fins d'après-midi qui s'étirent. Il ne cherche pas à convaincre — il s'impose doucement, et reste longtemps.</p>`,
    },
    {
      title: 'Le retour surprise de The National',
      slug: 'le-retour-surprse-de-the-national',
      excerpt: 'Premier extrait du nouvel album. Le groupe de Cincinnati confirme qu\'il n\'a rien perdu de son sens du drame et de la mélancolie élégante.',
      coverImage: 'https://images.unsplash.com/photo-1459749411175-04bf5292ceea?w=1200',
      status: 'PUBLISHED',
      publishedAt: new Date('2026-05-22'),
      categorySlug: 'actus',
      tags: ['indie rock', 'the national', 'nouvel album'],
      content: `<h2>Ils sont de retour</h2>
<p>Sans crier gare, The National a mis en ligne un nouveau titre vendredi dernier. « Dreaming » — c'est son nom — dure cinq minutes et quarante secondes, et chacune d'entre elles rappelle pourquoi le groupe de Matt Berninger est l'un des plus importants de sa génération.</p>
<p>La basse hypnotique de Scott Devendorf ouvre le morceau sur un groove lent et obsédant. Les guitares arrivent progressivement, les cordes s'installent, et la voix de Berninger — ce baryton inimitable — prend enfin la parole.</p>
<h2>Le drame, toujours</h2>
<p>Lyriquement, on est en territoire familier : les regrets, le temps qui passe, une certaine façon d'être adulte sans vraiment y croire. Mais l'écriture semble plus directe, moins cryptique que sur <em>First Two Pages of Frankenstein</em>.</p>
<blockquote>« J'essaie d'écrire des chansons que je comprendrais si je les entendais pour la première fois. »</blockquote>
<p>Un nouvel album serait attendu pour l'automne. D'ici là, « Dreaming » tourne en boucle.</p>`,
    },
    {
      title: 'La country aujourd\'hui — entre héritage et renouveau',
      slug: 'la-country-aujord-hui',
      excerpt: 'Entre héritage et renouveau, la country américaine traverse une période de transformations profondes. Panorama d\'un genre en pleine mutation.',
      coverImage: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=1200',
      status: 'PUBLISHED',
      publishedAt: new Date('2026-05-20'),
      categorySlug: 'dossiers',
      tags: ['country', 'dossier', 'americana'],
      content: `<h2>Nashville et ses fantômes</h2>
<p>La country a toujours été un genre paradoxal : profondément ancré dans une tradition orale et rurale, mais constamment tiraillé vers la modernité et le commerce. Aujourd'hui, cette tension n'a jamais été aussi visible — ni aussi fertile.</p>
<p>D'un côté, des artistes comme Zach Bryan, Lainey Wilson ou Tyler Childers rapatrient des valeurs esthétiques longtemps boudées par Nashville : l'authenticité des textes, la primauté de la mélodie, un rapport non médié à l'émotion.</p>
<h2>La nouvelle garde</h2>
<p>De l'autre, des voix comme Beyoncé avec <em>Cowboy Carter</em> ou Shaboozey interrogent les frontières raciales et culturelles d'un genre dont les origines sont bien plus métissées que son image ne le laisse croire.</p>
<blockquote>« La country n'a jamais été un genre blanc. Elle a toujours été un lieu de rencontre. »</blockquote>
<p>Ce dossier tente de cartographier ce mouvement : ses figures de proue, ses tensions internes, et ce qu'il dit d'une Amérique en train de se redéfinir.</p>
<h2>Vers une country globale ?</h2>
<p>En Europe, au Japon, en Australie, des scènes émergent qui s'approprient les codes du genre pour mieux les transformer. La country du XXIe siècle sera mondiale ou ne sera pas.</p>`,
    },
  ]

  for (const art of articles) {
    const { categorySlug, tags, ...data } = art
    await prisma.article.upsert({
      where:  { slug: data.slug },
      update: {},
      create: {
        ...data,
        author:   { connect: { email: 'admin@strata.media' } },
        category: { connect: { slug: categorySlug } },
        tags: {
          connectOrCreate: tags.map(name => ({
            where:  { name },
            create: { name },
          })),
        },
      },
    })
  }

  console.log('✅ Seed OK — 5 articles créés')
}

main()
  .catch(console.error)
  .finally(() => prisma.$disconnect())