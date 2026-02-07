// Vercel Serverless Function - Autenticação Admin
export default function handler(req, res) {
  // CORS headers
  res.setHeader('Access-Control-Allow-Credentials', true);
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'POST, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');

  if (req.method === 'OPTIONS') {
    res.status(200).end();
    return;
  }

  if (req.method !== 'POST') {
    res.status(405).json({ error: 'Method not allowed' });
    return;
  }

  const { password } = req.body;
  
  // Senha armazenada de forma segura no servidor
  // Em produção, use variável de ambiente: process.env.ADMIN_PASSWORD
  const ADMIN_PASSWORD = 'WSDinnerParty';
  
  if (password === ADMIN_PASSWORD) {
    // Token simples (timestamp + random)
    const token = Buffer.from(`${Date.now()}-${Math.random()}-authenticated`).toString('base64');
    
    res.status(200).json({ 
      success: true, 
      token 
    });
  } else {
    res.status(401).json({ 
      success: false, 
      message: 'Senha incorreta' 
    });
  }
}
