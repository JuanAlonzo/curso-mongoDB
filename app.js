import mongoose from "mongoose";
import Usuario from "./model.js";

async function main() {
  const uri = "mongodb://localhost:27017/tutorialdb";

  try {
    await mongoose.connect(uri);
    console.log(`Conectado a MongoDB: ${uri}`);

    console.log("Listando usuario...");
    const usuarios = await Usuario.find();
    console.log(usuarios);

    console.log("Buscar por email...");
    const usuarioEmail = await Usuario.findOne({
      email: "pepe.quinones@example.com",
    });
    if (usuarioEmail) {
      console.log("Usuario encontrado por email");
      console.log(`Dato en crudo: ${usuarioEmail}`);
      console.log(usuarioEmail.nombre);
      console.log(usuarioEmail.rol);
    } else {
      console.log("No se encontró un usuario con ese email");
    }

    console.log("Buscar usuario inexistente...");
    const usuarioInexistente = await Usuario.findOne({
      email: "usuario.inexistente@example.com",
    });
    console.log("Usuario inexistente encontrado:", usuarioInexistente);
  } catch (err) {
    console.error(
      "Error de conexión o al consultar los usuarios:",
      err.message,
    );
  } finally {
    if (mongoose.connection.readyState === 1) {
      await mongoose.connection.close();
      console.log("Conexión a MongoDB cerrada");
    }
  }
}

main();
