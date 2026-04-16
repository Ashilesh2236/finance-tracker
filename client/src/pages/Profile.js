import Navbar from "../components/Navbar";

function Profile() {
  const user = JSON.parse(localStorage.getItem("user"));

  return (
    <div>
      <Navbar />
      <div className="dashboard-container">
        <h2>User Profile</h2>

        {user ? (
          <div className="form-card">
            <p><b>Name:</b> {user.name}</p>
            <p><b>Email:</b> {user.email}</p>
            <p><b>Role:</b> {user.role}</p>
          </div>
        ) : (
          <p>No user data found</p>
        )}
      </div>
    </div>
  );
}

export default Profile;