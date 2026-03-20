import { v4 as uuidv4 } from 'uuid'
import { readDB, writeDB } from '../lib/bd'

export default function handler(req: any, res: any) {
  if (req.method !== 'POST') {
    return res.status(405).end()
  }

  const { nome, email, telefone } = req.body
  const db = readDB()

  if (!nome || !email || !telefone) {
    return res.status(400).json({ erro: 'Campos obrigatórios' })
  }

  const emailExiste = db.usuarios.find((u: any) => u.email === email)
  if (emailExiste) {
    return res.status(400).json({ erro: 'Email já existe' })
  }

  const novo = {
    id: uuidv4(),
    nome,
    email,
    telefone
  }

  db.usuarios.push(novo)
  writeDB(db)

  res.status(201).json(novo)
}