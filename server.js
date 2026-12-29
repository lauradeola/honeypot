const express = require('express');
const fs = require('fs');
const app = express();
app.use(express.urlencoded({ extended: false, limit: '2kb' }));

app.use((req, res, next) => {
  res.on('finish', () => {
    const evento = {
      quando: new Date().toISOString(),
      ip: req.ip,
      metodo: req.method,
      rota: req.originalUrl.slice(0, 200),
      agente: req.get('user-agent'),
      usuario: String(req.body?.usuario || '').slice(0, 50),
      tamanhoSenha: String(req.body?.senha || '').length
    };
    fs.appendFile('eventos.jsonl', JSON.stringify(evento) + '\n', () => {});
  });
  next();
});

app.get('/admin', (req, res) => res.send(`
  <form method="post">
    <input name="usuario" placeholder="Usuário">
    <input name="senha" type="password" placeholder="Senha">
    <button>Entrar</button>
  </form>`));

app.post('/admin', (req, res) => res.status(401).send('Credenciais inválidas'));

app.listen(3000, () => console.log('http://localhost:3000/admin'));