import axios from "axios";

const baseClient = axios.create({
  //   baseURL: "/test",
  headers: {
    "Content-Type": "application/json",
  },
});

export default baseClient;
