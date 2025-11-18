import { Router } from "express";
import { servicos } from "../models/servicos.js";

const servicosrouter = Router();

servicosrouter.post("/", async (req, res) => {
    try {
        const novoServico = await servicos.create(req.body);
        res.status(201).json(novoServico);
    } catch (error) {
        res.status(400).json({ error: error.message });
    }
});

servicosrouter.get("/", async (req, res) => {
    try {
        const lista = await servicos.find();
        res.json(lista);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

servicosrouter.get("/:id", async (req, res) => {
    try {
        const item = await servicos.findById(req.params.id);
        res.json(item);
    } catch (error) {
        res.status(400).json({ error: error.message });
    }
});

servicosrouter.put("/:id", async (req, res) => {
    try {
        const atualizado = await servicos.findByIdAndUpdate(req.params.id, req.body, { new: true });
        res.json(atualizado);
    } catch (error) {
        res.status(400).json({ error: error.message });
    }
});

servicosrouter.delete("/:id", async (req, res) => {
    try {
        await servicos.findByIdAndDelete(req.params.id);
        res.status(204).send();
    } catch (error) {
        res.status(400).json({ error: error.message });
    }
});

export { servicosrouter };
