const express = require('express');
const helmet = require('helmet');
const { exec } = require('child_process');

const app = express();
const PORT = process.env.PORT || 3000;

// =========================================================================
// VULNERABILIDAD 3 (DAST - ZAP): Cabeceras HTTP de seguridad desactivadas
// TODO [Bloque 4]: Descomentar la siguiente linea:
// app.use(helmet());
// =========================================================================

// =========================================================================
// VULNERABILIDAD 1 (SECRETOS - Gitleaks): Credencial quemada en codigo
// TODO [Bloque 4]: Reemplazar por process.env.PAYMENT_API_KEY || ''
// =========================================================================
// const PAYMENT_API_KEY = "df26_live_9kLmZ2pQ7rT4wX1yB6cV8nD3fG5jS0aH";

app.get('/', (req, res) => {
  res.setHeader('Content-Type', 'text/html; charset=utf-8');
  res.send(`<!DOCTYPE html>
<html lang="es">
<head><meta charset="utf-8"><title>DevFest SB 2026 - Frenos F1</title></head>
<body>
  <h1>Portal Demo DevSecOps</h1>
  <p>Estado de pasarela: ${PAYMENT_API_KEY ? 'Configurada' : 'Pendiente'}</p>
  <ul>
    <li><a href="/buscar?q=devsecops">Probar busqueda</a></li>
    <li><a href="/diagnostico?servicio=api">Probar diagnostico</a></li>
    <li><a href="/health">Estado del servicio</a></li>
  </ul>
</body>
</html>`);
});

// =========================================================================
// VULNERABILIDAD 2A (SAST - Semgrep): Cross-Site Scripting (XSS) reflejado
// =========================================================================
app.get('/buscar', (req, res) => {
  const q = req.query.q || '';
  res.send('<h1>Resultados de busqueda para: ' + q + '</h1>');
});

// =========================================================================
// VULNERABILIDAD 2B (SAST - Semgrep): Inyeccion de comandos del sistema
// =========================================================================
app.get('/diagnostico', (req, res) => {
  const servicio = req.query.servicio || 'api';
  exec('echo Verificando servicio ' + servicio, (error, stdout) => {
    if (error) {
      return res.status(500).json({ error: 'Error de diagnostico' });
    }
    return res.json({ resultado: stdout.trim() });
  });
});

app.get('/health', (req, res) => {
  res.status(200).json({ status: 'ok' });
});

app.listen(PORT, '0.0.0.0', () => {
  console.log(`Servidor corriendo en http://localhost:${PORT}`);
});
