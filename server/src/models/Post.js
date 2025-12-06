import mongoose from "mongoose";

const postSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: true,
      minlength: 5,
      maxlength: 120
    },
    imageURL: {
      type: String
    },
    content: {
      type: String,
      required: true,
      minlength: 50
    },
    username: {
      type: String,
      required: true
    },
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true
    }
  },
  { timestamps: true }
);

export const Post = mongoose.model("Post", postSchema);
