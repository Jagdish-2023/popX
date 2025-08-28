const Profile = () => {
  return (
    <div className="container py-3">
      <h5 className="mb-3">Account Settings</h5>
      <div className="d-flex align-items-center">
        <img
          src="https://placehold.co/50x50?text=MD"
          alt="profile"
          className="rounded-circle me-3"
        />
        <div>
          <h6 className="mb-0">Marry Doe</h6>
          <p className="text-muted mb-0">Marry@gmail.com</p>
        </div>
      </div>
      <p className="mt-3 text-muted">
        Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed diam nonumy
        eirmod tempor invidunt ut labore et dolore magna aliquyam erat.
      </p>
    </div>
  );
};

export default Profile;
