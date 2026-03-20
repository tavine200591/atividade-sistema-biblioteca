import fs from 'fs'
import path from 'path'

const filePath = path.join(process.cwd(), 'src/pages/api/bd.json')

export function readDB() {
  return JSON.parse(fs.readFileSync(filePath, 'utf-8'))
}

export function writeDB(data: any) {
  fs.writeFileSync(filePath, JSON.stringify(data, null, 2))
}