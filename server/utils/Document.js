import Document from "../models/Documents.js";

export const updateDocument = async (data) => {
  const { _id, html, field } = data;

  if (!_id || !html || !field) {
    console.error("updateDocument: saknas _id, html eller field");
    return;
  }

  try {
    const update = { [field]: html };
    await Document.findByIdAndUpdate(_id, update);
    console.log(`Dokument ${_id} uppdaterat (${field})`);
  } catch (err) {
    console.error("Fel vid uppdatering av dokument:", err);
  }
};
