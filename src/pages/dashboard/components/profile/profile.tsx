import { useEffect, useState } from "react";
import {
  getProfile,
  updateProfile,
  changePassword,
} from "../../../../services/authService";
import "./profile.css";

type ProfileData = {
  name: string;
  email: string;
};

function Profile() {
  const [profile, setProfile] = useState<ProfileData>({
    name: "",
    email: "",
  });

  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  const [oldPassword, setOldPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");

  // GET PROFILE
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
        alert("Failed to load profile");
      } finally {
        setLoading(false);
      }
    }

    fetchProfile();
  }, []);

  // UPDATE PROFILE
  const handleUpdateProfile = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);

    try {
      await updateProfile(profile);
      alert("Profile updated successfully");
    } catch (err) {
      console.error(err);
      alert("Update profile failed");
    } finally {
      setSaving(false);
    }
  };

  // CHANGE PASSWORD
  const handleChangePassword = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!oldPassword || !newPassword) {
      alert("Please fill all password fields");
      return;
    }

    try {
      await changePassword({
        old_password: oldPassword,
        new_password: newPassword,
      });

      alert("Password changed successfully");
      setOldPassword("");
      setNewPassword("");
    } catch (err) {
      console.error(err);
      alert("Change password failed");
    }
  };

  if (loading) return <p>Loading profile...</p>;

  return (
    <div className="profile-page">
      <h1>My Profile</h1>

      {/* === UPDATE PROFILE === */}
      <section className="card">
        <h2>Profile Information</h2>

        <form onSubmit={handleUpdateProfile}>
          <input
            type="text"
            placeholder="Full Name"
            value={profile.name}
            onChange={(e) => setProfile({ ...profile, name: e.target.value })}
          />

          <input
            type="email"
            placeholder="Email"
            value={profile.email}
            onChange={(e) => setProfile({ ...profile, email: e.target.value })}
          />

          <button type="submit" disabled={saving}>
            {saving ? "Saving..." : "Save Changes"}
          </button>
        </form>
      </section>

      {/* === CHANGE PASSWORD === */}
      <section className="card">
        <h2>Change Password</h2>

        <form onSubmit={handleChangePassword}>
          <input
            type="password"
            placeholder="Current Password"
            value={oldPassword}
            onChange={(e) => setOldPassword(e.target.value)}
          />

          <input
            type="password"
            placeholder="New Password"
            value={newPassword}
            onChange={(e) => setNewPassword(e.target.value)}
          />

          <button type="submit">Change Password</button>
        </form>
      </section>
    </div>
  );
}

export default Profile;
