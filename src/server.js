import cookieParser from "cookie-parser";
import express from "express";
import morgan from "morgan";
import {methods as routes} from "./routes.js";
import cors from "cors";
import dotenv from "dotenv";
dotenv.config();

export const app = express();

app.set("port", 5555);
app.listen(app.get("port"));
//console.log("Servidor corriendo en el puerto", app.get("port"));
//console.log("Directorio raíz: " + process.env.DIR_CMSHaciendas);

//Configuración.
app.set("view engine", "ejs"); // Configurar EJS como el motor de plantillas
app.use(express.static(process.env.DIR_SOLARCUN + "/public")); //El frontend cargará el contenido desde este directorio.
app.use(cookieParser());
//app.use(morgan("dev"));
app.use(express.json());
app.use("/", routes.router);
app.use(cors({
    origin: ["127.0.0.1:5555"]
}));