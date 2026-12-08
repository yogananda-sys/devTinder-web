import { useState, useRef } from "react";
import { Heart, X } from "lucide-react";
import { useDispatch } from "react-redux";
import axios from "axios";
import { BASE_URL } from "../utils/constants";
import { removeUserFromFeed } from "../utils/feedSlice";

const UserCardSwipe = ({ user }) => {
  const [moveX, setMoveX] = useState(0);
  const [dragging, setDragging] = useState(false);

  const startX = useRef(0);

  const handleStart = (e) => {
    startX.current = e.clientX;
    setDragging(true);
    e.currentTarget.setPointerCapture(e.pointerId);
  };

  const handleMove = (e) => {
    if (!dragging) return;

    setMoveX(e.clientX - startX.current);
  };

  const handleEnd = () => {
    if (!dragging) return;

    setDragging(false);

    if (moveX > 100) {
      handleRequests("Interested", user._id);
    } else if (moveX < -100) {
      handleRequests("Ignored", user._id);
    }

    setMoveX(0);
  };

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

  if (!user || user.length === 0) {
    return (
      <div className="flex justify-center items-center min-h-screen">
        <h2 className="text-2xl font-bold">No More Profiles!</h2>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-base-200 flex flex-col items-center p-5">
      <h1 className="text-2xl font-bold text-primary mb-6">❤️ MatchMate</h1>

      {/* Profile Card */}
      <div
        className="card bg-base-100 shadow-xl w-full max-w-sm overflow-hidden"
        style={{
          transform: `translateX(${moveX}px) rotate(${moveX / 15}deg)`,
          transition: dragging ? "none" : "transform 0.3s ease",
          touchAction: "pan-y",
          cursor: dragging ? "grabbing" : "grab",
        }}
        onPointerDown={handleStart}
        onPointerMove={handleMove}
        onPointerUp={handleEnd}
        onPointerCancel={handleEnd}
      >
        <figure className="h-96">
          <img
            src={user.photoUrl}
            alt="photo"
            className="w-full h-full object-cover"
            draggable="false"
          />
        </figure>

        <div className="card-body">
          <h2 className="card-title text-2xl">
            {user.firstName} {user.lastName}
          </h2>

          <p>
            {user.age} years - {user.gender}
          </p>

          <p>{user.about}</p>
          <div className="flex flex-wrap gap-2">
            {user.skills.map((interest, index) => (
              <span key={index} className="badge badge-primary badge-outline">
                {interest}
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* Swipe Buttons */}
      <div className="flex gap-8 mt-6">
        <button
          className="btn btn-circle btn-lg btn-error text-white"
          onClick={() => handleRequests("Ignored", user._id)}
        >
          <X size={28} />
        </button>

        <button
          className="btn btn-circle btn-lg btn-success text-white"
          onClick={() => handleRequests("Interested", user._id)}
        >
          <Heart size={26} />
        </button>
      </div>

      <p className="text-sm text-gray-500 mt-4">
        Swipe left to pass · Swipe right to like
      </p>
    </div>
  );
};

export default UserCardSwipe;
