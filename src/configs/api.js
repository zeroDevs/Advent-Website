const API = process.env.REACT_APP_API_URL || "http://localhost:4001/";

export default API.endsWith("/") ? API : `${API}/`;
