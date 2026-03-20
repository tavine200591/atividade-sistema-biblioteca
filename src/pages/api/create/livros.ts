import { v4 as uuidv4 } from 'uuid'
import { readDB, writeDB } from '../lib/bd'

export default function handler(req: any, res: any) {
  if (req.method !== 'POST') {
    return res.status(405).end()
  }

  const { titulo, genero, autor, quantidade } = req.body
  const db = readDB()

  if (!titulo || !genero || !autor || !quantidade) {
    return res.status(400).json({ erro: 'Campos obrigatórios' })
  }

  const duplicado = db.livros.find(
    (l: any) => l.titulo === titulo && l.autor === autor
  )

  if (duplicado) {
    return res.status(400).json({ erro: 'Livro já existe' })
  }

  const novo = {
    id: uuidv4(),
    titulo,
    genero,
    autor,
    quantidade,
    qtdEmprestados: 0
  }

  db.livros.push(novo)
  writeDB(db)

  res.status(201).json(novo)
}