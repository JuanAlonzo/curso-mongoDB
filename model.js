import mongoose from "mongoose";

const usuarioSchema = new mongoose.Schema({
  nombre: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  rol: { type: String, enum: ["admin", "empleado"], default: "empleado" },
  fecha_creacion: { type: Date, default: Date.now },
});

const Usuario = mongoose.model("Usuario", usuarioSchema);

export default Usuario;
