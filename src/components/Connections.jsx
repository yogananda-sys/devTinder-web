import axios from "axios";
import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { BASE_URL } from "../utils/constants";
import { addConnection } from "../utils/connectionSlice";

const Connections = () => {
  const connection = useSelector((store) => store.connection);

  const dispatch = useDispatch();

  const fetchConnections = async () => {
    // Fetch connections logic here
    try {
      const res = await axios.get(BASE_URL + "/user/connections", {
        withCredentials: true,
      });
      dispatch(addConnection(res.data.data));
    } catch (err) {
      console.error(
        err.response ? err.response.data : "Error fetching connections",
      );
    }
  };

  useEffect(() => {
    fetchConnections();
  }, []);

  if (!connection)
    return <div className="text-center m-4 p-4">Loading connections...</div>;
  if (connection.length === 0)
    return (
      <div className="text-center text-muted m-4 p-4">
        No connections found.
      </div>
    );

  return (
    <div className="flex  justify-center p-6">
      <div className="w-full max-w-5xl">
        {/* Heading */}
        <div className="text-center mb-10">
          <h1 className="text-4xl font-bold text-[#214A80]">Connections</h1>
        </div>

        {/* Profile Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-7">
          {connection.map((connection) => {
            const { _id, firstName, lastName, photoUrl, age, gender, about } =
              connection;
            return (
              <div
                key={_id}
                className="card bg-white shadow-md hover:shadow-xl
              hover:-translate-y-2 transition-all duration-300
              rounded-3xl"
              >
                <div className="card-body items-center text-center p-7">
                  <img
                    src={photoUrl}
                    alt="photo"
                    className="w-40 h-40 rounded-full object-cover"
                  />
                  <h2 className="text-2xl font-bold text-[#214A80]">
                    {firstName + " " + lastName}
                  </h2>
                  {age && gender && (
                    <p className="text-slate-500 font-medium">
                      {age} - {gender}
                    </p>
                  )}
                  <p className="text-[#365C8D] font-semibold mt-2">{about}</p>

                  {/* Button */}
                  {/* <button className="btn btn-primary btn-sm rounded-full mt-3 px-6">
                    View Profile
                  </button> */}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default Connections;
