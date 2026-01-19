import { useEffect, useState } from "react";
import { getProfile } from "../../../../../services/authService";

export type ProfileData = {
  name: string;
  email: string;
};

export function useProfile() {
  const [profile, setProfile] = useState<ProfileData>({
    name: "",
    email: "",
  });

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    async function fetchProfile() {
      try {
        const res = await getProfile();
        setProfile({
          name: res.data.name,
          email: res.data.email,
        });
      } catch (err) {
        console.error(err);
        setError("Failed to load profile");
      } finally {
        setLoading(false);
      }
    }

    fetchProfile();
  }, []);

  return {
    profile,
    loading,
    error,
  };
}
