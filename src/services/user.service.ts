import { ApiService } from "./api.service";
import type { UserProfileResponse } from "../types/user.types";

export class UserService extends ApiService {

  static getProfile(token: string) {
    return this.api.get<UserProfileResponse>(
      "/users/profile-data",
      {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      }
    );
  }

}