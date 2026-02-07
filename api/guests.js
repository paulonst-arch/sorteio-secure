// Vercel Serverless Function - Gestão de Convidados
// IMPORTANTE: Dados armazenados no servidor, nunca expostos ao cliente

// Armazenamento em memória (em produção, use Vercel KV ou PostgreSQL)
let guestsData = [
  { nick: 'Ana Silva', table: 1 },
  { nick: 'Bruno Costa', table: 2 },
  { nick: 'Carla Mendes', table: 3 },
  { nick: 'David Santos', table: 4 },
  { nick: 'Elena Rodrigues', table: 1 },
  { nick: 'Fernando Alves', table: 2 },
  { nick: 'Gabriela Lima', table: 3 },
  { nick: 'Hugo Pereira', table: 4 },
  { nick: 'Inês Martins', table: 1 },
  { nick: 'João Ferreira', table: 2 },
  { nick: 'Karina Sousa', table: 3 },
  { nick: 'Lucas Oliveira', table: 4 },
  { nick: 'Mariana Rocha', table: 1 },
  { nick: 'Nuno Cardoso', table: 2 },
  { nick: 'Olivia Barros', table: 3 },
  { nick: 'Pedro Gomes', table: 4 },
  { nick: 'Quirina Dias', table: 1 },
  { nick: 'Rafael Pinto', table: 2 },
  { nick: 'Sofia Teixeira', table: 3 },
  { nick: 'Tiago Lopes', table: 4 },
  { nick: 'Ursula Moreira', table: 1 },
  { nick: 'Vasco Cunha', table: 2 },
  { nick: 'Wanda Freitas', table: 3 },
  { nick: 'Xavier Ramos', table: 4 },
  { nick: 'Yara Nunes', table: 1 },
  { nick: 'Zé Carlos', table: 2 },
  { nick: 'Amanda Torres', table: 3 },
  { nick: 'Bernardo Cruz', table: 4 },
  { nick: 'Cecília Faria', table: 1 },
  { nick: 'Diogo Correia', table: 2 },
  { nick: 'Eduarda Reis', table: 3 },
  { nick: 'Fábio Monteiro', table: 4 },
  { nick: 'Gisela Castro', table: 1 },
  { nick: 'Henrique Borges', table: 2 },
  { nick: 'Iolanda Simões', table: 3 },
  { nick: 'Jorge Marques', table: 4 },
  { nick: 'Kelly Azevedo', table: 1 },
  { nick: 'Leonardo Vieira', table: 2 },
  { nick: 'Marta Coelho', table: 3 },
  { nick: 'Nelson Duarte', table: 4 },
  { nick: 'Odete Fonseca', table: 1 },
  { nick: 'Paulo Ribeiro', table: 2 },
  { nick: 'Quitéria Batista', table: 3 },
  { nick: 'Roberto Moura', table: 4 },
  { nick: 'Sandra Barbosa', table: 1 },
  { nick: 'Tomás Antunes', table: 2 },
  { nick: 'Úrsula Campos', table: 3 },
  { nick: 'Vítor Machado', table: 4 },
  { nick: 'Wilma Fernandes', table: 1 },
  { nick: 'Ximena Aragão', table: 2 },
  { nick: 'Yuri Pacheco', table: 3 },
  { nick: 'Zuleica Tavares', table: 4 },
  { nick: 'Alberto Sampaio', table: 1 },
  { nick: 'Beatriz Melo', table: 2 },
  { nick: 'César Navarro', table: 3 },
  { nick: 'Daniela Sá', table: 4 },
  { nick: 'Eduardo Lemos', table: 1 },
  { nick: 'Fabiana Braga', table: 2 },
  { nick: 'Gustavo Pires', table: 3 },
  { nick: 'Helena Vaz', table: 4 }
];

// Validação de token
function isValidToken(token) {
  if (!token) return false;
  try {
    const decoded = Buffer.from(token, 'base64').toString();
    return decoded.includes('authenticated');
  } catch {
    return false;
  }
}

export default function handler(req, res) {
  res.setHeader('Access-Control-Allow-Credentials', true);
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET, POST, PUT, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type, Authorization');

  if (req.method === 'OPTIONS') {
    res.status(200).end();
    return;
  }

  const token = req.headers.authorization?.replace('Bearer ', '');

  // GET /api/guests - Lista pública (só nomes, SEM mesas)
  if (req.method === 'GET' && !token) {
    const publicList = guestsData.map(g => g.nick).sort((a, b) => a.localeCompare(b));
    res.status(200).json(publicList);
    return;
  }

  // GET /api/guests (com token) - Lista completa para admin
  if (req.method === 'GET' && isValidToken(token)) {
    res.status(200).json(guestsData);
    return;
  }

  // POST /api/guests - Sortear mesa de um convidado específico
  if (req.method === 'POST') {
    const { nick } = req.body;
    
    if (!nick) {
      res.status(400).json({ error: 'Nick é obrigatório' });
      return;
    }

    const guest = guestsData.find(g => g.nick === nick);
    
    if (guest) {
      // Retorna APENAS a mesa, não toda a lista
      res.status(200).json({ table: guest.table });
    } else {
      res.status(404).json({ error: 'Convidado não encontrado' });
    }
    return;
  }

  // PUT /api/guests (com token) - Atualizar lista completa (admin)
  if (req.method === 'PUT' && isValidToken(token)) {
    if (!Array.isArray(req.body)) {
      res.status(400).json({ error: 'Dados inválidos' });
      return;
    }
    
    guestsData = req.body;
    res.status(200).json({ success: true, count: guestsData.length });
    return;
  }

  res.status(401).json({ error: 'Não autorizado' });
}
