export const validatePost = ({ title, imageURL, content }) => {
  const errors = {};
  if (!title || title.length < 5 || title.length > 120) {
    errors.title = "Title must be 5–120 characters";
  }
  if (imageURL && !/^https?:\/\/.+/.test(imageURL)) {
    errors.imageURL = "Image URL must be a valid URL";
  }
  if (!content || content.length < 50) {
    errors.content = "Content must be at least 50 characters";
  }
  return errors;
};
