import { model, Schema } from "mongoose";

const cabineSchema = new Schema({
    numero: { type: Number, required: true }
});

export const cabine = model("cabine", cabineSchema);