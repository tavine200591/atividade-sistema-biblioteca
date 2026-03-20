export default function handler(req: any, res: any) {
  const db = readDB()
  res.status(200).json(db.livros)
}
import { readDB, writeDB } from '../lib/bd'