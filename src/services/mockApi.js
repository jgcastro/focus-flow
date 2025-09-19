export const login = async (email, password) => {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (email === "test@example.com" && password === "password") {
        resolve({ success: true, token: "fake-jwt-token-for-session" });
      } else {
        reject(new Error("Invalid email or password"));
      }
    }, 1000);
  });
};
