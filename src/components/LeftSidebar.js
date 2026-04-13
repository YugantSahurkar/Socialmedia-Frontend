import axios from "axios";
import React from "react";
import { CiHome, CiSearch, CiUser, CiBookmark } from "react-icons/ci";
import { IoIosNotificationsOutline } from "react-icons/io";
import { IoMdLogOut } from "react-icons/io";
import { useSelector ,useDispatch } from "react-redux"; 
import { Link , useNavigate } from "react-router-dom";
import { USER_API_END_POINT } from "../utils/constant";
import toast from "react-hot-toast";
import { getMyProfile, getOtherUsers, getUser } from "../redux/userSlice";

function LeftSidebar() {
  const { user } = useSelector((store) => store.user);
const navigate=useNavigate();
const dispatch = useDispatch();

  const logoutHandler= async () =>{
    try {
      const res = await axios.get(`${USER_API_END_POINT}/logout `)
      dispatch(getUser(null));
      dispatch(getMyProfile(null));
      dispatch(getOtherUsers(null));
      navigate('/login')
      toast.success(res.data.message);
    } catch (error) {
      console.log(error);
    }
  }
  return (
    <div className="w-[20%] ">
      <div>
        <div>
          <img
            className="mx-4"
            width={"24px"}
            src="https://www.edigitalagency.com.au/wp-content/uploads/new-Twitter-logo-x-black-png.png"
            alt=""
          />
        </div>
        <div className="my-4">
          <Link to="/" className="flex items-center my-2 px-4 py-2 hover:bg-gray-200 hover:cursor-pointer rounded-full">
            <CiHome size="24px" />
            <div>
              <h1 className="font-bold text-lg ml-2">Home</h1>
            </div>
          </Link>
          <div className="flex items-center my-2 px-4 py-2 hover:bg-gray-200 hover:cursor-pointer rounded-full">
            <CiSearch size="24px" />
            <div>
              <h1 className="font-bold text-lg ml-2">Explore</h1>
            </div>
          </div>
          <div className="flex items-center my-2 px-4 py-2 hover:bg-gray-200 hover:cursor-pointer rounded-full">
            <IoIosNotificationsOutline size="24px" />
            <div>
              <h1 className="font-bold text-lg ml-2">Notification</h1>
            </div>
          </div>
          <Link to={`/Profile/${user?._id}`} className="flex items-center my-2 px-4 py-2 hover:bg-gray-200 hover:cursor-pointer rounded-full">
            <CiUser size="24px" />
            <div>
              <h1 className="font-bold text-lg ml-2">Profile</h1>
            </div>
          </Link>
          <div className="flex items-center my-2 px-4 py-2 hover:bg-gray-200 hover:cursor-pointer rounded-full">
            <CiBookmark size="24px" />
            <div>
              <h1 className="font-bold text-lg ml-2">Bookmark</h1>
            </div>
          </div>
          <div className="flex items-center my-2 px-4 py-2 hover:bg-gray-200 hover:cursor-pointer rounded-full">
            <IoMdLogOut size="24px" />
            <div onClick={logoutHandler}>
              <h1 className="font-bold text-lg ml-2">Logout</h1>
            </div>
          </div>
          <button className="px-4 py-2 border-none text-md bg-[#1881CA] w-full rounded-full text-white font-bold">
            Post
          </button>
        </div>
      </div>
    </div>
  );
}

export default LeftSidebar;
