import { getComments, addComment, deleteComment } from "../utils/Comment.js";
import { updateDocument } from "../utils/Document.js";

export default function registerCommentHandlers(io, socket) {
  socket.on("get-comments", async (documentId) => {
    const comments = await getComments(documentId);
    io.to(documentId).emit("get-comments", comments);
  });

  socket.on("add_comment", async (data) => {
    try {
      const { documentId, selection, text, allText, isCode } = data;
      const newtext = await addComment(
        documentId,
        socket.user.id,
        selection,
        text,
        allText,
        isCode
      );

      if (!isCode) {
        io.to(documentId).emit("content", newtext);
        await updateDocument({
          _id: documentId,
          html: newtext,
          field: "content",
        });
      }

      const comments = await getComments(documentId);
      io.to(documentId).emit("get-comments", comments);
    } catch (err) {
      console.error("Error adding comment:", err);
      socket.emit("error_comment", { message: "Could not add comment" });
    }
  });

  socket.on("delete_comment", async (data) => {
    try {
      const { documentId, commentId, allText, isCode } = data;

      if (!isCode) {
        const regex = new RegExp(
          `<mark[^>]*id=["']${commentId}["'][^>]*>(.*?)<\\/mark>`,
          "gs"
        );
        const newText = allText.replace(regex, (_, innerText) => innerText);

        io.to(documentId).emit("content", newText);
        await updateDocument({
          _id: documentId,
          html: newText,
          field: "content",
        });
      }
      await deleteComment(commentId);

      const comments = await getComments(documentId);
      io.to(documentId).emit("get-comments", comments);

      console.log(`Deleted comment ${commentId}`);
    } catch (err) {
      console.error("Error deleting comment:", err);
      socket.emit("error_comment", { message: "Could not delete comment" });
    }
  });
}
