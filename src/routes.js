import express from "express";
import { app } from "./server.js";
import dotenv from "dotenv";
import nodemailer from "nodemailer";
dotenv.config();

const router = express.Router(); 

//Página principal.
router.get("/",
    (req, res) => {
        res.render(process.env.DIR_SOLARCUN + "/src/views/home.ejs",
            { Session: req.MySession, Logo: req.Logo, Database: req.DatBase })
});
router.post("/api/contact" ,
    async (req, res) => {
        const { Name, Lastname, eMail, Tel, State, City } = req.body;

        // Configurar el transporte SMTP para Zoho
        const transporter = nodemailer.createTransport({
            host: 'smtp.zoho.com', // Servidor SMTP de Zoho
            port: 465,             // Puerto seguro SSL
            secure: true,          // Usar SSL
            auth: {
            user: 'ventas@solarcun.com',
            pass: process.env.MAIL_SALES_PWD,
            },
        });
        
        // Configurar el correo
        const mailOptions = {
            from: 'SolarCun - Ventas <ventas@solarcun.com>',
            to: 'solarcunn@gmail.com',
            subject: 'Solicitud de cotización',
            text: `Nombre: ${Name}.\nApellidos: ${Lastname}.\nCorreo: ${eMail}.\nTeléfono: ${Tel}.\nEstado: ${State}.\nCiudad: ${City}.`,
        };
        
        // Enviar el correo
        let Result = {success: "", message: ""};
        transporter.sendMail(mailOptions, (error, info) => {
            if (error) {
                Result.success = false; Result.message = "Ha ocurrido un error al enviar su solicitud: "+error;
                res.status(400).send(Result);
            } else {
                Result.success = true; Result.message = "Hemos recibido su mensaje. En breve, un asesor se contactará con usted.";
                res.status(200).send(Result);
            }
        });
    }
)

export const methods = {
    router
}