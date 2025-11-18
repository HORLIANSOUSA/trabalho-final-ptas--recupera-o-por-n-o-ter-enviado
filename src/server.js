import express from "express";
import mongoose from "mongoose";

import { servicosrouter } from "./routes/servicos.js";
import { cabinerouter } from "./routes/cabine.js";
import { agendamentorouter } from "./routes/agendamento.js";

const app = express();

app.use(express.json());

app.use("/servicos", servicosrouter);
app.use("/cabine", cabinerouter);
app.use("/agendamento", agendamentorouter);

mongoose.connect("mongodb://localhost:27017/trabalho");

app.listen(3333, () => {
    console.log("Servidor rodando em http://localhost:3333");
});
