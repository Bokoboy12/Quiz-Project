import { useState } from "react";
import { registerUser } from "../../../../services/authService";

export function useRegister(onSuccess?: () => void) {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const register = async (name: string, email: string, password: string) => {
    try {
      setLoading(true);
      setError(null);

      await registerUser({ name, email, password });

      onSuccess?.();
    } catch (err: any) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return { register, loading, error };
}
