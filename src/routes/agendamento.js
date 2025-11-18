import { Router } from "express";
import { agendamento } from "../models/agendamento.js";

const agendamentorouter = Router();

agendamentorouter.post("/", async (req, res) => {
    try {
        const novo = await agendamento.create(req.body);
        res.status(201).json(novo);
    } catch (error) {
        res.status(400).json({ error: error.message });
    }
});

agendamentorouter.get("/", async (req, res) => {
    try {
        const lista = await agendamento.find();
        res.json(lista);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

agendamentorouter.get("/:id", async (req, res) => {
    try {
        const item = await agendamento.findById(req.params.id);
        res.json(item);
    } catch (error) {
        res.status(400).json({ error: error.message });
    }
});

agendamentorouter.put("/:id", async (req, res) => {
    try {
        const atualizado = await agendamento.findByIdAndUpdate(req.params.id, req.body, { new: true });
        res.json(atualizado);
    } catch (error) {
        res.status(400).json({ error: error.message });
    }
});

agendamentorouter.delete("/:id", async (req, res) => {
    try {
        await agendamento.findByIdAndDelete(req.params.id);
        res.status(204).send();
    } catch (error) {
        res.status(400).json({ error: error.message });
    }
});

export { agendamentorouter };
