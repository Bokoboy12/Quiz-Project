// src/hooks/useLogin.ts
import { useState } from "react";
import { loginUser } from "../../../../services/authService";

export function useLogin(onSuccess?: () => void) {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const login = async (email: string, password: string) => {
    try {
      setLoading(true);
      setError(null);

      const data = await loginUser({ email, password });
    
      // simpan token (sementara localStorage, OK buat test)
      localStorage.setItem("access_token", data.access_token);

      onSuccess?.();
    } catch (err: any) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return { login, loading, error };
}
