import { model, Schema } from "mongoose";

const AgendamentoSchema = new Schema({
    numero: { type: Number, required: true },

    cabine: { 
        type: Schema.Types.ObjectId, 
        ref: "cabine", 
        required: true 
    },

    servico: { 
        type: Schema.Types.ObjectId, 
        ref: "servicos", 
        required: true 
    }
});

export const agendamento = model("agendamento", AgendamentoSchema);