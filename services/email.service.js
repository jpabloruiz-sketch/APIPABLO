const nodemailer = require("nodemailer");

const transporter = nodemailer.createTransport({
  service: "gmail",
  auth: {
    user: process.env.MAIL,
    pass: process.env.GPASS, // Asegúrate de que esta sea la "App Password"
  },
});

// email.service.js
exports.sendEmail = async (email, subject, text) => {
  try {
    const mailOptions = {
      from: email, // El remitente es quien llena el formulario
      to: process.env.MAIL, // ¡AQUÍ PONEMOS TU CORREO PARA QUE TE LLEGUE A TI!
      subject: subject,
      text: `Mensaje de: ${email}\n\n${text}`, // Incluimos el email del usuario en el texto
    };

    // Usamos await para esperar que Google confirme el envío
    const info = await transporter.sendMail(mailOptions);
    console.log("Correo enviado con éxito: " + info.response);
  } catch (err) {
    console.error("Error crítico al enviar el correo:", err);
  }
};
