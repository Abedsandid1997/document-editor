import mongoose, { Schema, model } from "mongoose";

const documentSchema = new Schema(
  {
    title: { type: String, required: true },
    content: { type: String, required: true },

    owner: {
      type: Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    isCode: {
      type: Boolean,
      default: false,
      required: true,
    },
    sharedWith: [
      {
        type: Schema.Types.ObjectId,
        ref: "User",
      },
    ],
  },
  { timestamps: true }
);

export default mongoose.models.Document || model("Document", documentSchema);