import axios from "axios";
import { BASE_URL } from "../utils/constants";
import { removeUserFromFeed } from "../utils/feedSlice";
import { useDispatch } from "react-redux";

const UserCard = ({ user }) => {
  const { _id, firstName, lastName, age, gender, about, skills, photoUrl } =
    user;
  const dispatch = useDispatch();

  const handleRequests = async (status, id) => {
    // Implement request functionality here
    try {
      const res = await axios.post(
        BASE_URL + "/request/send/" + status + "/" + id,
        {},
        { withCredentials: true },
      );
      dispatch(removeUserFromFeed(id));
      console.log(res.data.message);
    } catch (err) {
      console.error(err.response?.data || "Something went wrong");
    }
  };

  return (
    <div className="card bg-base-100 shadow-md border border-base-300 rounded-2xl p-4 w-full max-w-sm">
      {/* Profile Header */}
      <div className="flex items-center gap-4">
        <img
          src={photoUrl}
          alt="Profile Photo"
          className="w-24 h-24 rounded-xl object-cover"
        />

        <div className="flex-1 min-w-0">
          <h2 className="text-xl font-bold">
            {firstName} {lastName}
          </h2>

          <p className="text-sm text-base-content/60 mt-1">
            {age} years · {gender}
          </p>

          {/* <span className="badge badge-success badge-sm mt-2">Active</span> */}
        </div>
      </div>

      <div className="divider my-2"></div>

      {/* About Section */}
      <div>
        <h3 className="font-semibold text-base mb-2">About</h3>

        <p className="text-sm text-base-content/70 leading-relaxed">{about}</p>
      </div>

      <div className="divider my-2"></div>

      {/* Interests Section */}
      <div>
        <h3 className="font-semibold text-base mb-3">Interested In</h3>

        <div className="flex flex-wrap gap-2">
          {skills.map((interest, index) => (
            <span key={index} className="badge badge-primary badge-outline">
              {interest}
            </span>
          ))}
        </div>
      </div>
      {/* Action Buttons */}
      <div className="flex gap-3 mt-5">
        <button
          onClick={() => handleRequests("Ignored", _id)}
          className="btn btn-outline btn-error flex-1 rounded-xl"
        >
          Ignore
        </button>

        <button
          onClick={() => handleRequests("Interested", _id)}
          className="btn btn-primary flex-1 rounded-xl"
        >
          <span>♥</span>
          Interested
        </button>
      </div>
    </div>
  );
};

export default UserCard;
