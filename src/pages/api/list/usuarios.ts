export default function handler(req: any, res: any) {
  const db = readDB()
  res.status(200).json(db.usuarios)
}
import { readDB, writeDB } from '../lib/bd'