import axios from "axios";

export class ApiService {
  protected static api = axios.create({
    baseURL: "https://route-posts.routemisr.com",
  });
}