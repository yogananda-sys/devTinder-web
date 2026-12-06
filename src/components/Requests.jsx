import { useDispatch, useSelector } from "react-redux";
import axios from "axios";
import { addRequest } from "../utils/requestSlice";
import { useEffect, useState } from "react";
import { BASE_URL } from "../utils/constants";
import { removeRequest } from "../utils/requestSlice";

const Requests = () => {
  const requests = useSelector((store) => store.request);
  const dispatch = useDispatch();

  const [error, setError] = useState(null);

  const fetchRequests = async () => {
    try {
      const res = await axios.get(BASE_URL + "/user/requests/received", {
        withCredentials: true,
      });
      dispatch(addRequest(res.data.data));
    } catch (err) {
      console.log("ERROR " + err.response.message);
      console.error(
        err.response ? err.response.data.message : "Error fetching requests",
      );
    }
  };

  const handleReviewAction = async (status, _id) => {
    try {
      await axios.post(
        BASE_URL + "/request/review/" + status + "/" + _id,
        {},
        { withCredentials: true },
      );
      dispatch(removeRequest(_id));
    } catch (err) {
      setError(
        err.response
          ? err.response.data.message
          : "Error handling review action",
      );
      setTimeout(() => {
        setError(null);
      }, 5000);
    }
  };

  useEffect(() => {
    fetchRequests();
  }, []);

  if (!requests) return;
  if (requests.length === 0)
    return <div className="text-center p-4 m-4">No requests found.</div>;

  return (
    <>
      {error && (
        <div className="toast toast-top toast-center z-9999">
          <div className="alert alert-error shadow-lg">
            <span>{error}</span>
          </div>
        </div>
      )}
      <div className="mx-auto max-w-6xl p-4 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {requests.map((request) => {
          const { _id, firstName, lastName, photoUrl, age, gender, about } =
            request.fromUserId;
          return (
            <div
              key={_id}
              className="card bg-base-100 shadow-xl border border-base-300"
            >
              <div className="card-body">
                {/* Header */}
                <div className="flex justify-between items-center">
                  <h2 className="card-title text-lg">User Request</h2>

                  <span
                    className={`badge ${
                      request.status === "Interested"
                        ? "badge-warning"
                        : request.status === "Accepted"
                          ? "badge-success"
                          : "badge-error"
                    }`}
                  >
                    {request.status}
                  </span>
                </div>

                {/* Profile */}
                <div className="flex items-center gap-4 mt-3">
                  <div className="avatar">
                    <div className="w-20 rounded-xl">
                      <img src={photoUrl} alt={firstName} />
                    </div>
                  </div>

                  <div>
                    <h3 className="font-bold text-lg">
                      {firstName} {lastName}
                    </h3>

                    <p className="text-sm opacity-60">
                      {gender} · {age} years
                    </p>
                  </div>
                </div>

                <div className="divider my-1"></div>

                {/* About */}
                <div>
                  <h4 className="font-semibold mb-1">About</h4>

                  <p className="text-sm opacity-70">{about}</p>
                </div>

                <div className="divider my-1"></div>

                {/* Accept / Reject */}
                {request.status === "Interested" ? (
                  <div className="flex gap-3">
                    <button
                      className="btn btn-success flex-1"
                      onClick={() => handleReviewAction("Accepted", request._id)}
                    >
                      ✓ Accept
                    </button>

                    <button
                      className="btn btn-error flex-1"
                      onClick={() => handleReviewAction("Rejected", request._id)}
                    >
                      ✕ Reject
                    </button>
                  </div>
                ) : (
                  <div
                    className={`text-center font-semibold ${
                      request.status === "Accepted"
                        ? "text-success"
                        : "text-error"
                    }`}
                  >
                    Request {request.status}
                  </div>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </>
  );
};

export default Requests;
