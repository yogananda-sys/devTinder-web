import { useState } from "react";
import axios from "axios";
import { BASE_URL } from "../utils/constants";
import { useNavigate } from "react-router";

const EditProfile = ({ user }) => {
  const [firstName, setFirstName] = useState(user?.firstName);
  const [lastName, setLastName] = useState(user?.lastName);
  const [photoUrl, setPhotoUrl] = useState(user?.photoUrl);
  const [age, setAge] = useState(user?.age);
  const [gender, setGender] = useState(user?.gender);
  const [about, setAbout] = useState(user.about);

  const [error, setError] = useState(null);
  const [success, setSuccess] = useState(false);

  const navigate = useNavigate();

  const handleSave = async (e) => {
    e.preventDefault();
    setError(null); // Reset error state before making the request
    try {
      await axios.patch(
        BASE_URL + "/profile/edit",
        {
          firstName,
          lastName,
          photoUrl,
          age,
          gender,
          about,
        },
        { withCredentials: true },
      );
      setSuccess(true);
      setTimeout(() => {
        setSuccess(false);
      }, 2000); // Show success message for 2 seconds
    } catch (err) {
      setError(
        err.response && err.response.data
          ? err.response.data || "Error saving profile"
          : "Error saving profile",
      );
    }
  };

  const handleCancel = () => {
    navigate("/");
  };

  return (
    <>
      {success && (
        <div className="toast toast-top toast-center z-[9999]">
          <div className="alert alert-success shadow-lg">
            <span>Profile saved successfully.</span>
          </div>
        </div>
      )}
      <div className="mask-linear-to-fuchsia-500 bg-base-200 flex items-center justify-center p-4">
        <div className="card bg-base-100 shadow-xl w-full max-w-2xl">
          <div className="card-body">
            <h2 className="card-title text-2xl">Edit Profile</h2>

            <p className="text-base-content/60 mb-4">
              Update your personal information
            </p>

            <form onSubmit={handleSave}>
              {/* Profile Photo */}
              <div className="flex flex-col items-center mb-6">
                <div className="avatar">
                  <div className="w-24 rounded-full ring ring-primary ring-offset-base-100 ring-offset-2">
                    <img src={photoUrl} alt="Profile" />
                  </div>
                </div>
                <p className="text-sm mt-3 font-medium">Profile Photo</p>
              </div>

              {/* First Name & Last Name */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="form-control">
                  <label className="label">
                    <span className="label-text font-semibold">First Name</span>
                  </label>
                  <input
                    type="text"
                    name="firstName"
                    value={firstName}
                    onChange={(e) => setFirstName(e.target.value)}
                    className="input input-bordered w-full"
                    placeholder="First Name"
                    required
                  />
                </div>

                <div className="form-control">
                  <label className="label">
                    <span className="label-text font-semibold">Last Name</span>
                  </label>
                  <input
                    type="text"
                    name="lastName"
                    value={lastName}
                    onChange={(e) => setLastName(e.target.value)}
                    className="input input-bordered w-full"
                    placeholder="Last Name"
                    required
                  />
                </div>
              </div>

              {/* Photo URL */}
              <div className="form-control mt-4">
                <label className="label">
                  <span className="label-text font-semibold">Photo URL</span>
                </label>
                <input
                  type="url"
                  name="PhotoUrl"
                  value={photoUrl}
                  onChange={(e) => setPhotoUrl(e.target.value)}
                  className="input input-bordered w-full"
                  placeholder="Enter photo URL"
                />
              </div>

              {/* Age & Gender */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-4">
                <div className="form-control">
                  <label className="label">
                    <span className="label-text font-semibold">Age</span>
                  </label>
                  <input
                    type="number"
                    name="age"
                    value={age}
                    onChange={(e) => setAge(e.target.value)}
                    className="input input-bordered w-full"
                    min="1"
                    max="120"
                  />
                </div>

                <div className="form-control">
                  <label className="label">
                    <span className="label-text font-semibold">Gender</span>
                  </label>
                  <select
                    name="gender"
                    value={gender}
                    onChange={(e) => setGender(e.target.value)}
                    className="select select-bordered w-full"
                  >
                    <option value="">Select Gender</option>
                    <option value="male">Male</option>
                    <option value="female">Female</option>
                    <option value="other">Other</option>
                  </select>
                </div>
              </div>

              {/* About */}
              <div className="form-control mt-4">
                <label className="label">
                  <span className="label-text font-semibold">About</span>
                </label>
                <textarea
                  name="about"
                  value={about}
                  onChange={(e) => setAbout(e.target.value)}
                  className="textarea textarea-bordered w-full h-28"
                  placeholder="Tell us about yourself..."
                />
              </div>

              {/* Skills */}
              {/* <div className="form-control mt-4">
              <label className="label">
                <span className="label-text font-semibold">Skills</span>
              </label>
              <input
                type="text"
                value={skillInput}
                onChange={(e) => setSkillInput(e.target.value)}
                className="input input-bordered w-full"
                placeholder="React, JavaScript, Node.js"
              />
              <label className="label">
                <span className="label-text-alt">
                  Separate skills with commas
                </span>
              </label>

              <div className="flex flex-wrap gap-2 mt-2">
                {skillInput
                  .split(",")
                  .map((skill) => skill.trim())
                  .filter(Boolean)
                  .map((skill, index) => (
                    <span
                      key={`${skill}-${index}`}
                      className="badge badge-primary badge-outline"
                    >
                      {skill}
                    </span>
                  ))}
              </div>
            </div> */}

              {/* Error Message */}
              {error && (
                <div className="alert alert-error mt-3">
                  <span>{error}</span>
                </div>
              )}

              {/* Buttons */}
              <div className="flex justify-end gap-3 mt-6">
                <button
                  type="button"
                  onClick={handleCancel}
                  className="btn btn-outline"
                >
                  Cancel
                </button>

                <button type="submit" className="btn btn-primary">
                  Save Profile
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </>
  );
};

export default EditProfile;
