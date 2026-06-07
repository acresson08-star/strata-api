import { Router } from 'express'
import multer from 'multer'
import path from 'path'
import { getAll, upload, remove } from '../controllers/media.controller.js'
import { requireAuth } from '../middlewares/auth.middleware.js'

const storage = multer.diskStorage({
  destination: 'uploads/',
  filename: (req, file, cb) => {
    const unique = `${Date.now()}-${Math.round(Math.random() * 1e9)}`
    cb(null, `${unique}${path.extname(file.originalname)}`)
  },
})

const uploader = multer({ storage, limits: { fileSize: 10 * 1024 * 1024 } })

const router = Router()

router.get('/',        requireAuth, getAll)
router.post('/',       requireAuth, uploader.single('file'), upload)
router.delete('/:id',  requireAuth, remove)

export default router