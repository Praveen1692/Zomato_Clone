import mongoose from "mongoose";
export interface Iuser extends mongoose.Document {
    name: string,
    email: string,
    image: string,
    role: string
}

const userSchema: mongoose.Schema<Iuser> = new mongoose.Schema({
    name: {
        type: String,
        required: true
    },
    email: {
        type: String,
        required: true,
        unique: true
    },
    image: {
        type: String,
        required: true
    },
    role: {
        type: String,

        default: null
    }
}, { timestamps: true })

export const User = mongoose.model<Iuser>("User", userSchema);