import mongoose from "mongoose";
import Usuario from "./model.js";

async function main() {
  const uri = "mongodb://localhost:27017/tutorialdb";

  try {
    await mongoose.connect(uri);
    console.log("Conectado a MongoDB");

    console.log("Creando un nuevo usuario...");
    const nuevoUsuario = new Usuario({
      nombre: "Julian Torres",
      email: "julian.torres@example.com",
      rol: "empleado",
    });

    const usuarioGuardado = await nuevoUsuario.save();

    console.log("Usuario guardado:", usuarioGuardado);
  } catch (err) {
    console.error("Error de conexión o al guardar el usuario:", err.message);

    if (err.code === 11000) {
      console.error(
        "El email ya está en uso. Por favor, utiliza un email diferente.",
      );
    }
  } finally {
    if (mongoose.connection.readyState === 1) {
      await mongoose.connection.close();
      console.log("Conexión a MongoDB cerrada");
    }
  }
}

main();
