export interface ApiResponse<T> {
  state: boolean;
  status: number;
  message: string;
  payload: {
    state: boolean;
    message: string;
    body: {
      data: T;
      errors?: string[];
    };
  };
}
