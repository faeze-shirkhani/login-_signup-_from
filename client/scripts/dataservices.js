const baseURL = "http://localhost:3000/users"

export const createUser = async (userData) => {
  try {
    const response = await fetch(`${baseURL}/register`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(userData),
    });
    const newMember = await response.json();
    return { res: newMember, error: null };
  } catch (err) {
    return { res: null, error: err };
  }
};


export const loginUser = async (loginData) => {
  try {
    const response = await fetch(`${baseURL}/login`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(loginData),
    });
    const data = await response.json();
    return { res: data, error: null };
  } catch (err) {
    return { res: null, error: err };
  }
};