import React from "react";
import { IoMdArrowBack } from "react-icons/io";
import { Link, useParams } from "react-router-dom";
import Avatar from "react-avatar";
import { useSelector, useDispatch} from "react-redux";
import useGetProfile from "../hooks/useGetProfile";
import axios from "axios";
import { USER_API_END_POINT } from "../utils/constant";
import toast from "react-hot-toast"
import { followingUpdate } from "../redux/userSlice";
import { getRefresh } from "../redux/tweetSlice";
const Profile = () => {
  const { user, profile } = useSelector((store) => store.user);
  const { id } = useParams();
  useGetProfile(id);
  const dispatch = useDispatch();

  const followAndUnfollowHandler = async () => {
    if(user.following.includes(id)){
        // unfollow
        try {
            axios.defaults.withCredentials = true;
            const res = await axios.post(`${USER_API_END_POINT}/unfollow/${id}`, {id:user?._id});
            console.log(res);
            dispatch(followingUpdate(id));
            dispatch(getRefresh());
            toast.success(res.data.message);
        } catch (error) {
            toast.error(error.response.data.message);
            console.log(error);
        }
        
    }else{
        // follow
        try {
            axios.defaults.withCredentials = true;
            const res = await axios.post(`${USER_API_END_POINT}/follow/${id}`, {id:user?._id});
            console.log(res);
            dispatch(followingUpdate(id));
            dispatch(getRefresh());
            toast.success(res.data.message);
        } catch (error) {
            toast.error(error.response.data.message);
            console.log(error);
        }
    }
}


  return (
    <div className="w-[50%] border-l border-r border-gray-200">
      <div className="flex items-center py-2 ">
        <Link
          to="/"
          className="p-2 rounded-full  hover:bg-gray-200 hover:cursor-pointer"
        >
          <IoMdArrowBack size="24px" />
        </Link>
        <div className="ml-2">
          <h1 className="font-bold text-lg">{profile?.name}</h1>
          <p className="text-gray-500 text-sm">10 Post</p>
        </div>
      </div>
      <div className="w-50% ">
        <img
          src="https://marketplace.canva.com/EAFK_XV_Ht8/1/0/1600w/canva-black-typographic-retro-moon-and-astronaut-twitter-header-0NTqoXhUtsE.jpg"
          alt=""
        />
        <div className=" absolute top-52 border-4 ml-2 border-white rounded-full">
          {" "}
          <Avatar
            src="https://github.com/shadcn.png"
            size="95"
            round={true}
          />
        </div>
        <div className="text-right m-3 ">
          { profile?._id === user?._id ? (
            <button className="p-4 py-1  hover:bg-gray-200 border border-gray-400 rounded-full">
              Edit Profile
            </button>
          ) : (
            <button onClick={followAndUnfollowHandler} className="p-4 py-1 bg-black  text-white  rounded-full ">
             {user.following.includes(id) ? "Following":"Follow"}
            </button>
          )}
        </div>
        <div className="m-4">
          <h1 className="font-bold text-xl">{profile?.name}</h1>
          <p className="color-gray">{`@${profile?.username}`}</p>
        </div>
        <div className="m-4 text-sm">
          <p>
          🌐 Exploring the web's endless possibilities with MERN Stack 🚀 | Problem solver by day, coder by night 🌙 | Coffee lover ☕ | Join me on this coding journey!
          </p>
        </div>
      </div>
    </div>
  );
};

export default Profile;
