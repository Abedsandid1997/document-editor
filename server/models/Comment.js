import mongoose, { Schema, model } from "mongoose";

const commentSchema = new Schema(
  {
    documentId: String,
    user: { type: Schema.Types.ObjectId, ref: "User" },
    text: String,
    selection: String,
  },
  { timestamps: true }
);

export default mongoose.models.Comment || model("Comment", commentSchema);

