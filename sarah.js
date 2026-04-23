export default async function handler(req, res) {
  
  const response = await fetch('https://api.groq.com/v1/chat/completions', {
    
    method: 'POST',
    headers: {
      'Authorization': `Bearer ${process.env.GROQ_KEY}`,
      'Content-Type': 'application/json'
    },
    body: JSON.stringify(req.body)
  });
  
  res.json(await response.json());
  
}
