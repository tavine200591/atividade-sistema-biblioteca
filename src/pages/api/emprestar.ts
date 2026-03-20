import { v4 as uuidv4 } from 'uuid'
import { readDB, writeDB } from './lib/bd'

export default function handler(req: any, res: any) {
  if (req.method !== 'POST') {
    return res.status(405).end()
  }

  const { usuarioId, livrosIds } = req.body
  const db = readDB()

  const usuario = db.usuarios.find((u: any) => u.id === usuarioId)
  if (!usuario) {
    return res.status(400).json({ erro: 'Usuário não existe' })
  }

  const livros = livrosIds.map((id: string) =>
    db.livros.find((l: any) => l.id === id)
  )

  if (livros.some((l: any) => !l)) {
    return res.status(400).json({ erro: 'Livro inválido' })
  }

  for (let livro of livros) {
    if (livro.quantidade <= livro.qtdEmprestados) {
      return res.status(400).json({ erro: 'Livro indisponível' })
    }
  }

  livros.forEach((livro: any) => {
    livro.qtdEmprestados++
  })

  const emprestimo = {
    id: uuidv4(),
    usuarioId,
    livrosIds,
    status: 'ativo'
  }

  db.emprestimos.push(emprestimo)
  writeDB(db)

  res.status(201).json(emprestimo)
}