const API_BASE_URL = "/api/v1";

// Define the payload type for registration
type RegisterPayload = {
  name: string;
  email: string;
  password: string;
};

export async function registerUser(payload: RegisterPayload) {
  const res = await fetch(`${API_BASE_URL}/auth/register`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(payload),
  });

  const data = await res.json();

  if (!res.ok) {
    throw new Error(data?.error?.message || "Register failed");
  }

  return data;
}

// Define the payload type for registration
type LoginPayload = {
  email: string;
  password: string;
};

export async function loginUser(payload: LoginPayload) {
  const res = await fetch(`${API_BASE_URL}/auth/login`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Accept: "application/json",
    },
    body: JSON.stringify(payload),
  });

  const data = await res.json();

  if (!res.ok) {
    throw new Error(data?.error?.message || "Login failed");
  }

  return data.data; // access_token, refresh_token, expires_in
}

// Fetch user profile using the stored access token
export async function getProfile() {
  const token = localStorage.getItem("access_token");

  const res = await fetch(`${API_BASE_URL}/auth/profile`, {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });

  if (!res.ok) {
    throw new Error("Failed to fetch profile");
  }

  return res.json();
}

// Update user profile using the stored access token
export async function updateProfile(data: { name: string; email: string }) {
  const token = localStorage.getItem("access_token");

  const res = await fetch(`${API_BASE_URL}/auth/profile`, {
    method: "PUT",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify(data),
  });

  if (!res.ok) {
    throw new Error("Update profile failed");
  }

  return res.json();
}

// Change user password using the stored access token
export async function changePassword(data: {
  old_password: string;
  new_password: string;
}) {
  const token = localStorage.getItem("access_token");

  const res = await fetch(`${API_BASE_URL}/auth/change-password`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify(data),
  });

  if (!res.ok) {
    throw new Error("Change password failed");
  }

  return res.json();
}
