import mongoose from "mongoose";
import Usuario from "./model.js";

async function main() {
  try {
    const uri = "mongodb://localhost:27017/tutorialdb";

    await mongoose.connect(uri);
    console.log("Conectado a MongoDB");

    const filtro = { email: "pepe.quinones@example.com" };

    const resultadoDelete = await Usuario.deleteOne(filtro);
    console.log("Resultado del delete:", resultadoDelete);

    if (resultadoDelete.deletedCount === 1) {
      console.log("Usuario eliminado exitosamente");
    } else {
      console.log("No se encontró un usuario para eliminar con ese email");
    }

    const buscarDeNuevo = await Usuario.findOne(filtro);
    console.log("Buscar de nuevo después del delete:", buscarDeNuevo);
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
