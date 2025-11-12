import mongoose from "mongoose";

// 1 - create a schema
// 2 - model based off  of that schema

// schema
const noteSchema = mongoose.Schema(
  {
    title: {
      type: String,
      required: true,
    },
    content: {
      type: String,
      required: true,
    },
  },
  { timestamps: true } // by default, mongdb will give createdAt, updateAt fields
);

// model
const Note = mongoose.model("Note", noteSchema);

export default Note;
