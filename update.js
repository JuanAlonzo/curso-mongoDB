import mongoose from "mongoose";
import Usuario from "./model.js";

async function main() {
  const uri = "mongodb://localhost:27017/tutorialdb";

  try {
    await mongoose.connect(uri);

    console.log("Conectado a MongoDB");

    const filtro = { email: "pepe.quinones@example.com" };

    const actualizacion = {
      $set: {
        rol: "empleado",
        nombre: "Pepe Quiñones Actualizado",
      },
    };

    const resultado = await Usuario.updateOne(filtro, actualizacion);

    console.log("Resultado de la actualización:", resultado);

    const pepeQuinones = await Usuario.findOne(filtro);
    console.log("Usuario actualizado:", pepeQuinones);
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
