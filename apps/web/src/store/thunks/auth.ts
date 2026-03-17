import type { AppDispatch } from "@/store/store";
import { apiRequest } from "@/lib/api/client";
import { setError, setLoading, setToken, setUser } from "@/store/slices/auth";
import type { LoginInput, RegisterInput } from "@/lib/validators/auth";

type AuthResponse = {
  user: {
    id: string;
    email: string;
    firstName: string;
    lastName: string;
    verificationLevel: string;
  };
  token: string;
  refreshToken: string;
};

export function loginThunk(payload: LoginInput) {
  return async (dispatch: AppDispatch): Promise<void> => {
    try {
      dispatch(setLoading(true));
      dispatch(setError(null));

      const response = await apiRequest<AuthResponse>("/auth/login", {
        method: "POST",
        body: JSON.stringify(payload)
      });

      dispatch(setUser(response.user));
      dispatch(setToken(response.token));
    } catch (error) {
      dispatch(setError(error instanceof Error ? error.message : "Login failed"));
      throw error;
    } finally {
      dispatch(setLoading(false));
    }
  };
}

export function registerThunk(payload: RegisterInput) {
  return async (dispatch: AppDispatch): Promise<void> => {
    try {
      dispatch(setLoading(true));
      dispatch(setError(null));

      const response = await apiRequest<AuthResponse>("/auth/register", {
        method: "POST",
        body: JSON.stringify(payload)
      });

      dispatch(setUser(response.user));
      dispatch(setToken(response.token));
    } catch (error) {
      dispatch(setError(error instanceof Error ? error.message : "Registration failed"));
      throw error;
    } finally {
      dispatch(setLoading(false));
    }
  };
}