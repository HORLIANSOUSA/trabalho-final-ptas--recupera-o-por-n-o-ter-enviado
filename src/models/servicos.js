import { model, Schema } from "mongoose";

const ServicosSchema = new Schema({
    nome: { type: String, required: true },
    descricao: { type: String, required: true },
    preco: { type: Number, required: true }
});

export const servicos = model("servicos", ServicosSchema);