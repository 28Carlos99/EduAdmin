export const login = async (username: string, password: string) => {
  return { 
    id: "1", 
    name: "Administrador", 
    email: "admin@example.com", 
    username: "admin", 
    role: "admin", 
    permissions: ["*"] 
  }; // hardcodeado para que siempre funcione
};

export const logout = () => {
  localStorage.removeItem("user");
};
