import { cabine } from "../models/cabinedelavagem.js";

export class CabineController {
    async criar(req, res) {
        try {
            const nova = await cabine.create(req.body);
            res.status(201).json(nova);
        } catch (error) {
            res.status(400).json({ error: error.message });
        }
    }

    async listar(req, res) {
        try {
            const lista = await cabine.find();
            res.json(lista);
        } catch (error) {
            res.status(500).json({ error: error.message });
        }
    }

    async listarPorId(req, res) {
        try {
            const item = await cabine.findById(req.params.id);
            res.json(item);
        } catch (error) {
            res.status(400).json({ error: error.message });
        }
    }

    async atualizar(req, res) {
        try {
            const atualizado = await cabine.findByIdAndUpdate(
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
            await cabine.findByIdAndDelete(req.params.id);
            res.status(204).send();
        } catch (error) {
            res.status(400).json({ error: error.message });
        }
    }
}

export const cabineController = new CabineController();
