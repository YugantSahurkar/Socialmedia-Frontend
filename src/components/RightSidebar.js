import React from "react";
import { CiSearch } from "react-icons/ci";
import Avatar from "react-avatar";
import { Link } from "react-router-dom";

const DEFAULT_AVATAR_URL =
  "https://tricky-photoshop.com/wp-content/uploads/2017/08/final-1.png";

const RightSidebar = ({ otherUsers }) => {
  console.log(otherUsers);
  return (
    <div className="w-[25%]">
      <div className="p2 flex items-center p-2 w bg-gray-100 rounded-full outline-none">
        <CiSearch size="24px" />
        <input
          type="text"
          className="bg-transparent outline-none px-2"
          placeholder="Search"
          aria-label="Search users"
        />
      </div>
      <div className="p-4 bg-gray-100 rounded-2xl my-4">
        <h1 className="font-bold text-lg my-3">Who To Follow</h1>
        {otherUsers?.length ? (
          otherUsers.map((user) => (
            <div
              key={user?._id}
              className="flex items-center justify-between my-3"
            >
              <div className="flex">
                <Avatar
                  src={user?.avatarUrl || DEFAULT_AVATAR_URL}
                  size="40"
                  round={true}
                />
                <div className="ml-2">
                  <h1 className="font-bold">{user?.name}</h1>
                  <p className="text-sm">{`@${user?.username}`}</p>
                </div>
              </div>
              <div>
                <Link to={`/profile/${user?._id}`}>
                  <button className="px-4 py-1 bg-black text-white rounded-full">
                    Profile
                  </button>
                </Link>
              </div>
            </div>
          ))
        ) : (
          <p className="text-sm text-gray-500">No suggestions available</p>
        )}
      </div>
    </div>
  );
};

export default RightSidebar;
