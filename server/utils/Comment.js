import Comment from "../models/Comment.js";

export const getComments = async (documentId) => {
  if (!documentId) {
    console.error("getcomments: missed document id");
    return;
  }
  try {
    const comments = await Comment.find({ documentId }).populate(
      "user",
      "name email"
    );
    return comments;
  } catch (error) {
    console.error("Error in getting the comments:", error);
  }
};

export const addComment = async (
  documentId,
  user,
  selection,
  text,
  allText,
  isCode
) => {
  if (!documentId || !user || !selection || !text) {
    console.error("addComment: missed documentId, user, selectionor text");
    return;
  }

  try {
    const newComment = await Comment.create({
      documentId,
      user,
      selection,
      text,
    });
    if (isCode) return;
    let newtext = allText.replace(
      selection,
      `<mark id="${newComment._id}" class="commented"> ${selection}</mark>`
    );
    return newtext;
  } catch (error) {
    console.error("Error in adding the comments", error);
  }
};

export const deleteComment = async (commentId) => {
  if (!commentId) {
    console.error("deleteComment: missed dcommentId.");
    return;
  }

  try {
    await Comment.findByIdAndDelete(commentId);
  } catch (error) {
    console.error("Error in deletting the comments", error);
  }
};
