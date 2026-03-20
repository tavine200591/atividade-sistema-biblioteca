import { readDB, writeDB } from './lib/bd'
export default function handler(req: any, res: any) {
  if (req.method !== 'PUT') {
    return res.status(405).end()
  }

  const { emprestimoId } = req.body
  const db = readDB()

  const emprestimo = db.emprestimos.find(
    (e: any) => e.id === emprestimoId && e.status === 'ativo'
  )

  if (!emprestimo) {
    return res.status(400).json({ erro: 'Empréstimo não encontrado' })
  }

  emprestimo.livrosIds.forEach((id: string) => {
    const livro = db.livros.find((l: any) => l.id === id)
    if (livro) livro.qtdEmprestados--
  })

  emprestimo.status = 'concluído'

  writeDB(db)

  res.status(200).json(emprestimo)
}
