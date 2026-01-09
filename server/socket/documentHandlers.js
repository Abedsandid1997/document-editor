import { updateDocument } from "../utils/Document.js";

let timeout;

export default function registerDocumentHandlers(io, socket) {
  socket.on("title", (data) => {
    io.to(data._id).emit("title", data.html);
    clearTimeout(timeout);
    timeout = setTimeout(
      () => updateDocument({ ...data, field: "title" }),
      2000
    );
  });

  socket.on("content", (data) => {
    io.to(data._id).emit("content", data.html);
    console.log(data.html);
    clearTimeout(timeout);
    timeout = setTimeout(
      () => updateDocument({ ...data, field: "content" }),
      2000
    );
  });
}
