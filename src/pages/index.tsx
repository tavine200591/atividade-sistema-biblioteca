import { useEffect, useState } from 'react'

export default function Home() {
  const [usuarios, setUsuarios] = useState<any[]>([])
  const [livros, setLivros] = useState<any[]>([])
  const [emprestimos, setEmprestimos] = useState<any[]>([])
  const [usuarioId, setUsuarioId] = useState('')
  const [mensagem, setMensagem] = useState('')

  useEffect(() => {
    carregarDados()
  }, [])

  async function carregarDados() {
    try {
      const usuariosData = await fetch('/api/list/usuarios').then(r => r.json())
      const livrosData = await fetch('/api/list/livros').then(r => r.json())
      const emprestimosData = await fetch('/api/list/emprestimos').then(r => r.json())

      setUsuarios(usuariosData)
      setLivros(livrosData)
      setEmprestimos(emprestimosData)
    } catch (err) {
      console.error('Erro ao carregar dados', err)
    }
  }

  async function emprestar(livroId: string) {
    const res = await fetch('/api/emprestar', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        usuarioId,
        livrosIds: [livroId]
      })
    })

    const data = await res.json()

    if (res.ok) {
      setMensagem('Empréstimo realizado!')
    } else {
      setMensagem('❌ ' + data.erro)
    }

    carregarDados()
  }

  async function devolver(id: string) {
    const res = await fetch('/api/devolver', {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ emprestimoId: id })
    })

    const data = await res.json()

    if (res.ok) {
      setMensagem('Devolvido com sucesso!')
    } else {
      setMensagem('❌ ' + data.erro)
    }

    carregarDados()
  }

  return (
    <div style={styles.container}>
      <h1 style={styles.logo}>📚 Biblioteca Online 📚</h1>


      <select
        style={styles.select}
        value={usuarioId}
        onChange={e => setUsuarioId(e.target.value)}
      >
        <option value="">Selecionar usuário</option>
        {usuarios.map(u => (
          <option key={u.id} value={u.id}>
            {u.nome}
          </option>
        ))}
      </select>

      {mensagem && <p style={styles.msg}>{mensagem}</p>}

    
      <h2 style={styles.section}>Catálogo</h2>
      <div style={styles.grid}>
        {livros.map(l => {
          const disponivel = l.quantidade > l.qtdEmprestados

          return (
            <div key={l.id} style={styles.card}>
              <h3>{l.titulo}</h3>
              <p>{l.autor}</p>
              <p>{l.qtdEmprestados}/{l.quantidade}</p>

              <button
                style={{
                  ...styles.button,
                  backgroundColor: disponivel ? '#e50914' : 'gray'
                }}
                disabled={!disponivel}
                onClick={() => emprestar(l.id)}
              >
                {disponivel ? 'Emprestar' : 'Indisponível'}
              </button>
            </div>
          )
        })}
      </div>

    
      <h2 style={styles.section}>Empréstimos Ativos</h2>

      {emprestimos.filter(e => e.status === 'ativo').length === 0 && (
        <p style={{ color: '#aaa' }}>Nenhum empréstimo ativo</p>
      )}

      <div style={styles.grid}>
        {emprestimos
          .filter(e => e.status === 'ativo')
          .map(e => {
            const usuario = usuarios.find(u => u.id === e.usuarioId)

            return (
              <div key={e.id} style={styles.card}>
                <h3>{usuario?.nome || 'Usuário'}</h3>
                <p style={{ fontSize: '12px' }}>ID: {e.id}</p>

                <button
                  style={{ ...styles.button, backgroundColor: '#00c853' }}
                  onClick={() => devolver(e.id)}
                >
                  Devolver
                </button>
              </div>
            )
          })}
      </div>
    </div>
  )
}

const styles = {
  container: {
    backgroundColor: '#141414',
    minHeight: '100vh',
    color: 'white',
    padding: '20px'
  },
  logo: {
    fontSize: '32px'
  },
  section: {
    marginTop: '30px'
  },
  select: {
    marginTop: '10px',
    padding: '10px',
    borderRadius: '5px'
  },
  msg: {
    marginTop: '10px',
    color: '#0f0'
  },
  grid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fill, minmax(200px, 1fr))',
    gap: '20px',
    marginTop: '10px'
  },
  card: {
    backgroundColor: '#1f1f1f',
    padding: '15px',
    borderRadius: '10px'
  },
  button: {
    marginTop: '10px',
    padding: '10px',
    border: 'none',
    borderRadius: '5px',
    color: 'white',
    cursor: 'pointer'
  }
}