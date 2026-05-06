import express from 'express';
import path from 'path';
import { createServer as createViteServer } from 'vite';

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json());

  // Form Submission API
  app.post('/api/submit-form', (req, res) => {
    const { name, email, subject, message, formType } = req.body;
    
    console.log(`[Form Submission - ${formType || 'General'}]`);
    console.log(`To: admin@teslaincinnovation.space`);
    console.log(`From: ${name} (${email})`);
    console.log(`Subject: ${subject}`);
    console.log(`Message: ${message}`);

    // In a real production environment, integrate with SendGrid/Mailgun/SMTP here.
    // For this environment, we simulate a successful dispatch.
    res.json({ 
      success: true, 
      message: 'Your message has been sent successfully to the Tesla Innovation Command Center.' 
    });
  });

  // NowPayments IPN (Optional placeholder for payment verification)
  app.post('/api/payments/ipn', (req, res) => {
    console.log('NowPayments IPN Received:', req.body);
    res.status(200).send('OK');
  });

  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Tesla Innovation Hub running on http://localhost:${PORT}`);
  });
}

startServer();
