const UserCard = ({ user }) => {
  return (
    <div className="card bg-base-100 shadow-md border border-base-300 rounded-2xl p-4 w-full max-w-sm">
      {/* Profile Header */}
      <div className="flex items-center gap-4">
        <img
          src={user.photoUrl}
          alt={user.firstName}
          className="w-24 h-24 rounded-xl object-cover"
        />

        <div className="flex-1 min-w-0">
          <h2 className="text-xl font-bold">
            {user.firstName} {user.lastName}
          </h2>

          <p className="text-sm text-base-content/60 mt-1">
            {user.age} years · {user.gender}
          </p>

          {/* <span className="badge badge-success badge-sm mt-2">Active</span> */}
        </div>
      </div>

      <div className="divider my-2"></div>

      {/* About Section */}
      <div>
        <h3 className="font-semibold text-base mb-2">About</h3>

        <p className="text-sm text-base-content/70 leading-relaxed">
          {user.about}
        </p>
      </div>

      <div className="divider my-2"></div>

      {/* Interests Section */}
      <div>
        <h3 className="font-semibold text-base mb-3">Interested In</h3>

        <div className="flex flex-wrap gap-2">
          {user.skills.map((interest, index) => (
            <span key={index} className="badge badge-primary badge-outline">
              {interest}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
};

export default UserCard;
