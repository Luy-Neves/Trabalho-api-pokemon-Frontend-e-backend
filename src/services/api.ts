import axios from "axios";

export const api = axios.create({
  baseURL: "http://43.157.186.184",
  headers: {
    "Content-Type": "application/json",
  },
  timeout: 10000,
});
