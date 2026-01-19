import { useProfile } from "../../hooks/useProfile";
import "./profile.css";

function Profile() {
  const { profile, loading, error } = useProfile();

  if (loading) return <p>Loading...</p>;
  if (error) return <p>{error}</p>;

  return (
    <div className="profile-slide">
      <h2>My Profile</h2>

      <div className="profile-item">
        <label>Name</label>
        <p>{profile.name}</p>
      </div>

      <div className="profile-item">
        <label>Email</label>
        <p>{profile.email}</p>
      </div>
    </div>
  );
}

export default Profile;
