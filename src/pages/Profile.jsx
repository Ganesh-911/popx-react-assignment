import MobileLayout from "../components/MobileLayout";

function Profile() {
  return (
    <MobileLayout>
      <div className="profile-page">
        <h2>Account Settings</h2>

        <div className="profile-header">
          <img
            src="https://i.pravatar.cc/150?img=47"
            alt="Profile"
          />

          <div className="profile-info">
            <h3>Marry Doe</h3>
            <p>MarryDoe@gmail.com</p>
          </div>
        </div>

        <p className="profile-description">
          Lorem Ipsum Dolor Sit Amet, Consetetur
          Sadipscing Elitr, Sed Diam Nonumy Eirmod
          Tempor Invidunt Ut Labore Et Dolore Magna
          Aliquyam Erat.
        </p>
      </div>
    </MobileLayout>
  );
}

export default Profile;