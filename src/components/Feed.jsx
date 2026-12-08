import axios from "axios";
import { useDispatch, useSelector } from "react-redux";
import { BASE_URL } from "../utils/constants";
import { addFeed } from "../utils/feedSlice";
import { useEffect } from "react";
import UserCard from "./UserCard";
import UserCardSwipe from "./UserCardSwipe";

const Feed = () => {
  const feed = useSelector((store) => store.feed);
  const user = useSelector((store) => store.user);
  const dispatch = useDispatch();

  const getFeed = async () => {
    //if (feed) return;
    try {
      const res = await axios.get(BASE_URL + "/feed", {
        withCredentials: true,
      });
      dispatch(addFeed(res?.data?.data));
    } catch (err) {
      console.error(err?.response?.data || "Something went wrong");
    }
  };

  useEffect(() => {
    if (!user) return;
    getFeed();
  }, [user]);

  if (!feed) return;
  if (feed.length === 0) return <div className="flex justify-center my-10">No users found</div>;

  return (
    feed && (
      <div className="flex justify-center my-10">
        {/* <UserCard user={feed[0]} /> */}
        <UserCardSwipe user={feed[0]} />
      </div>
    )
  );
};

export default Feed;
