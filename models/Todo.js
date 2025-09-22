import mongoose, { Schema } from "mongoose";

const todoSchema = new Schema({
    title: {
        type: String,
        required: true
    },
    tags: {
        type: [String],
        default: []
    },
    isCompleted: {
        type: Boolean,
        default: false
    }
})

export default mongoose.model("Todo", todoSchema);