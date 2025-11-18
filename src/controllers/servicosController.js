import { servicos } from "../models/servicos.js";

export class ServicosController {
    async criar(req, res) {
        try {
            const novo = await servicos.create(req.body);
            res.status(201).json(novo);
        } catch (error) {
            res.status(400).json({ error: error.message });
        }
    }

    async listar(req, res) {
        try {
            const lista = await servicos.find();
            res.json(lista);
        } catch (error) {
            res.status(500).json({ error: error.message });
        }
    }

    async listarPorId(req, res) {
        try {
            const item = await servicos.findById(req.params.id);
            res.json(item);
        } catch (error) {
            res.status(400).json({ error: error.message });
        }
    }

    async atualizar(req, res) {
        try {
            const atualizado = await servicos.findByIdAndUpdate(
                req.params.id,
                req.body,
                { new: true }
            );
            res.json(atualizado);
        } catch (error) {
            res.status(400).json({ error: error.message });
        }
    }

    async deletar(req, res) {
        try {
            await servicos.findByIdAndDelete(req.params.id);
            res.status(204).send();
        } catch (error) {
            res.status(400).json({ error: error.message });
        }
    }
}

export const servicosController = new ServicosController();
