import { ApiService } from "./api.service";
import { z } from "zod";

import { schema as signInSchema } from "../schemas/SignInSchema";
import { schema as signUpSchema } from "../schemas/SignUpSchema";

type SignInData = z.infer<typeof signInSchema>;
type SignUpData = z.infer<typeof signUpSchema>;

export class AuthService extends ApiService {

  static signIn(data: SignInData) {
    return this.api.post("/users/signin", data);
  }

  static signUp(data: SignUpData) {
    return this.api.post("/users/signup", data);
  }

}