import { readDB } from '../lib/bd'

export default function handler(req: any, res: any) {
  const db = readDB()
  res.status(200).json(db.emprestimos || [])
}