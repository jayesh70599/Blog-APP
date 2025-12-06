export const validateRegister = ({ username, email, password }) => {
  const errors = {};
  if (!username || username.length < 3 || username.length > 30) {
    errors.username = "Username must be 3–30 characters";
  }
  if (!email || !/^\S+@\S+\.\S+$/.test(email)) {
    errors.email = "Valid email is required";
  }
  if (!password || password.length < 6) {
    errors.password = "Password must be at least 6 characters";
  }
  return errors;
};

export const validateLogin = ({ emailOrUsername, password }) => {
  const errors = {};
  if (!emailOrUsername) {
    errors.emailOrUsername = "Email or username is required";
  }
  if (!password) {
    errors.password = "Password is required";
  }
  return errors;
};
