import Documents from "../models/Documents.js";
import User from "../models/User.js";
import Comment from "../models/Comment.js";
export const resolvers = {
  Query: {
    docuemnts: async (_, __, { req }) => {
      if (!req.isAuth) {
        throw new Error("Unauthorized");
      }

      return await Documents.find({ owner: req.user.id });
    },
    comments: async (_, __, { req }) => {
      if (!req.isAuth) {
        throw new Error("Unauthorized");
      }
      return await Comment.find();
    },
    users: async (_, __, { req }) => {
      if (!req.isAuth) {
        throw new Error("Unauthorized");
      }
      return await User.find();
    },
    document: async (_, args, { req }) => {
      if (!req.isAuth) {
        throw new Error("Unauthorized");
      }
      return await Documents.findById(args.id);
    },
    user: async (_, args, req) => {
      if (!req.isAuth) {
        throw new Error("Unauthorized");
      }
      return await User.findById(args.id);
    },
    comment: async (_, args, req) => {
      if (!req.isAuth) {
        throw new Error("Unauthorized");
      }

      return await Comment.findById(args.id);
    },
  },
  User: {
    docuemnts: async (parent, req) => {
      if (!req.isAuth) {
        throw new Error("Unauthenticated");
      }
      return Documents.find({ owner: parent.id });
    },
    comments: async (parent) => Comment.find({ user: parent.id }),
  },
  Document: {
    comments: async (parent) => Comment.find({ documentId: parent.id }),
    owner: async (parent) => await User.findById(parent.owner._id),
  },
  Comment: {
    user: async (parent) => User.findById(parent.user._id),
  },
  Mutation: {
    deleteDocument: async (_, args, { req }) => {
      if (!req.isAuth) {
        throw new Error("Unauthorized");
      }
      const doc = await Documents.findById(args.id);
      if (!doc) {
        throw new Error("Document not found");
      }

      await Documents.findByIdAndDelete(args.id);
      return true;
    },
    addDocument: async (_, args, { req }) => {
      if (!req.isAuth) {
        throw new Error("Unauthorized");
      }
      const ownerExists = await User.findById(req.user.id);
      if (!ownerExists) throw new Error("Owner not found");

      const newDoc = await Documents.create({
        title: args.document.title,
        content: args.document.content,
        owner: req.user.id,
        isCode: args.document.isCode ?? false,
      });

      return newDoc;
    },
  },
};
