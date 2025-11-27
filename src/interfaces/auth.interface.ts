export interface AuthResponse {
  access_token: string;
  user: User;
}

export interface User {
  username: string;
  role: string;
}
