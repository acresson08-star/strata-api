import bcrypt from 'bcryptjs'
import jwt from 'jsonwebtoken'
import prisma from '../lib/prisma.js'

function signToken(user) {
  return jwt.sign(
    { id: user.id, email: user.email, role: user.role },
    process.env.JWT_SECRET,
    { expiresIn: process.env.JWT_EXPIRES_IN }
  )
}

export async function login(req, res) {
  const { email, password } = req.body
  if (!email || !password)
    return res.status(400).json({ message: 'Email et mot de passe requis' })

  const user = await prisma.user.findUnique({ where: { email } })
  if (!user) return res.status(401).json({ message: 'Identifiants invalides' })

  const valid = await bcrypt.compare(password, user.password)
  if (!valid) return res.status(401).json({ message: 'Identifiants invalides' })

  const token = signToken(user)
  res.json({ token, user: { id: user.id, email: user.email, role: user.role, name: user.name } })
}

export async function me(req, res) {
  const user = await prisma.user.findUnique({
    where: { id: req.user.id },
    select: { id: true, email: true, role: true, name: true }
  })
  if (!user) return res.status(404).json({ message: 'Utilisateur introuvable' })
  res.json(user)
}

export async function logout(req, res) {
  res.json({ message: 'Déconnecté' })
}