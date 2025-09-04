import express, { json } from 'express';
const app = express();
const PORT = 3000;

// Middleware para parsear JSON
app.use(json());

// Ruta para recibir los datos del formulario
app.post('/api/contact', (req, res) => {
    const { name, email, phone, subject, message } = req.body;

    // Aquí puedes guardar los datos en una base de datos, enviar un correo, etc.
    // Por ejemplo, solo respondemos con éxito:
    if (name && email && subject && message) {
        res.json({ success: true });
    } else {
        res.json({ success: false });
    }
});

// Iniciar el servidor
app.listen(PORT, () => {
    console.log(`Servidor escuchando en http://localhost:${PORT}`);
});