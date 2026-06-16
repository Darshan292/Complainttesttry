import axios from "axios";

const API = axios.create({
  baseURL: "https://musical-guacamole-pj7p6xq76vc756-8000.app.github.dev/",
});

export default API;