import { Router } from 'express'
import { getAll, getBySlug, getById, create, update, remove, toggleStatus, search, stats, incrementViews } from '../controllers/articles.controller.js'
import { requireAuth } from '../middlewares/auth.middleware.js'

const router = Router()

router.post('/id/:id/views', incrementViews)
router.get('/search',      search)
router.get('/stats',       requireAuth, stats)
router.get('/',            getAll)
router.get('/id/:id',      requireAuth, getById)
router.get('/:slug',       getBySlug)
router.post('/',           requireAuth, create)
router.put('/:id',         requireAuth, update)
router.delete('/:id',      requireAuth, remove)
router.patch('/:id/status',requireAuth, toggleStatus)

export default router