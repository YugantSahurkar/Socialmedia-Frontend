import React from "react";
import Avatar from "react-avatar";
import { FaRegComment } from "react-icons/fa6";
import { FaRegHeart } from "react-icons/fa";
import { FaRegBookmark } from "react-icons/fa";
import { USER_API_END_POINT } from "../utils/constant";
import { MdOutlineDelete } from "react-icons/md";
import axios from "axios";
import { TWEET_API_END_POINT } from "../utils/constant";
import toast from "react-hot-toast";
import { useSelector, useDispatch } from "react-redux";
import { getRefresh } from "../redux/tweetSlice";
import { timeSince } from "../utils/constant";
const Tweet = ({ tweet }) => {
  const { user } = useSelector((store) => store.user);
  const dispatch = useDispatch();

  const likeOrDislikeHandler = async (id) => {
    try {
      const res = await axios.put(
        `${TWEET_API_END_POINT}/like/${id}`,
        { id: user?._id },
        {
          withCredentials: true,
        }
      );
      console.log(res);
      dispatch(getRefresh());
      toast.success(res.data.message);
    } catch (error) {
      toast.error(
        error.response?.data?.message || "An error occurred. Please try again."
      );
      console.error(error);
    }
  };

  const bookmarkHandler = async (id) => {
    try {
      const res = await axios.put(
        `${USER_API_END_POINT}/bookmark/${id}`,
        { id: user?._id },
        { withCredentials: true }
      );

      if (res.data?.message) {
        toast.success(res.data.message);
      } else {
        toast.success("Bookmark added successfully.");
      }

      console.log("Response:", res);
      dispatch(getRefresh());
    } catch (error) {
      const errorMessage =
        error.response?.data?.message || "An error occurred. Please try again.";
      toast.error(errorMessage);
      console.log(error);
    }
  };

  const deleteTweetHandler = async (id) => {
    try {
        axios.defaults.withCredentials = true;
        const res = await axios.delete(`${TWEET_API_END_POINT}/delete/${id}`);
        console.log(res);
        dispatch(getRefresh());
        toast.success(res.data.message);
    } catch (error) {
        toast.success(error.response.data.message);
        console.log(error);
    }
}
  return (
    <div className="border rounded-xl  border-gray-200">
      <div>
        <div className="flex p-3">
          <Avatar
            src="data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAOEAAADhCAMAAAAJbSJIAAABX1BMVEX///+Lzcz3sqIqPUtAIR7wgoH0n5qDysn3tKPwf3/W6+yMzs2O0dD/uKiHy8ooOkharq79sJ+Dz846AABCYXUsQE7I5ubx+fnzmpEiMUK64OA9FhI/HRouDg3ykYub09Pj8vI3GBYmAAD1pZwAIDQtAAD2fHs2T2Cu29s7CQDwtKXwrZ30nJNnmJseOEgAMEMHKDp3oqFmf33Jj4JKKiZcaWi9wruHXFPlfHv4va/xiob97Oi5jYUeKz05U2XY291PSUdZYV9QTUtwSULlt6rKv7YdAAC1f3SiyMR0vr5/Vk75x7zSzs0iAADZoJSFbm6mgXypr7O6vsJtjo2AtbRJOTdFLy3jno66yMJaNzKaa2FgdHPWvLG7w7ylZmBuW1myqqmTU1D92tJ9bmyShYTKo6Kbj44OAAC9rax1ZGPek5KTn5pYLijHqqTThYMwIB3Ga2pHaXEAGC97hYtSYGoxRzjiAAAQQElEQVR4nO2djVcTxxrGs5vEbLIfaQIhQMi3EDBpCIJVowUVbUQtClIRtFelrdZr29te/P/PndnPmd3Z3ZndTQL37HNOe4BAsr8877zvOzObMZGIFStWrFixYsWKFStWrFixYsWKFStWrFixYsWK9X+ncrnRaORyOfD/cnnaFxOpyrm5xbqUsUtaXZxrXHrScm6xrmQyiqJwToGfgofqi7nLilnOrXIQjsCGc2Yy4mpu2lfLrPJcHdD5wCGYmUx97hJZWZ6T/L0jeHlZIHN1BvPskKuNaV++rxa5oHwaZEacmzaCl8qrofA0ZTKLFzVYI+GDUi4mY2R8OuO0eRyai5BPY7xY4zEnZkIziSInSpL1fUZqTBvLVLkejg+AASlHkvLmHoLIZVanTaYreICKGtvRxss391IzMxvczIwiIo8ryoXo5gIZqLFxgO3GvZmZtUplKZVKVaQbMxsS9nsXwMYca3umsSlHG9fv/1Qx2DRV7m/MXMcJOYVrTBdwkcFAY7i9fHN/aw1n07V2fe2+ZP+z6SZVugjVbBON4bZWWXKwGVp64CCcZqSWOb8I1WwDbNdv2EPShfAnJyGniFNqcXKeBloh+WqGhs2DEJT/xjQA57wBgW0gJNe8QpKaEETqFMqGa46RYEUTj2ZobcMJCeNQQ5x4vll1BTyCfYl0LwAeUOWGCyE36V7cFVBUKjNHovRyJhBgqmKvh9NCdAUE5lXAVYrBHAQVccOVcKKIHoCqedLLtYCEeF86NUT3Rkbk1lQjXgX00DXR6IgTSjceZUK6XoEXGhQwZW+8HYgTKRoehV7kglQISxVvCyFiY/yADY9CL20EHX+qlipeo1BHHH8D5/Xy0oNQFs4c+VkIe9RxA9Y9mm1RCVgF6QEB4phnGp7zwVBB2kwdv6aaTI83ofpMJ25UAgNWd7vywyIN4XizjfebLP0UdBg2qyOZ5wuPqQi5MQ5Fr0FolPtAfDe7AJAvPKIzcXxD0XtGCGdMgfhaT44hH9A1OsKxFf6yz6IMa6JpQlWbp12dzyVMlTohdMZD6B2jsOtGCasEtYCq1eZSamvr5GR398nN09Emb/IBwu8IJoqE4T+eOPXOo5zZlGra2jS0D3SsqtvtAgyBF2RLAo+KlE2VcsP51o4ln/o2VNIbi3BpV5Z5Ab18HMVFBdLzZghvrVKPHtAnzdgIm7uyPw+B8DHtCnr0ycYvzXB4wQ9KSFkvgJSoCVf931yspQlGSByILoQRT/gpLMSiNHUSjJD3He2mMtESUlgYCSFt48ZFbSJuoQjkR7gVkPA7+s26SE3ELBT39vYyBES8HnoQgjJo+9b6yVvqgRitiaiF4jdQe05E6SU6eSITQpT90ekp8uj+yS7sbY41cNrWVEWMDnARsVDcUwm/cUYT1rU1nYSglemOTk9g3/ZD1/rpcUvtT6utrZujrlxg2FKOcC6MPq1mIclErPOu2gllfvPmFoDTHt00Wxyh2zLflWprxJBqwCtGBZhzBqkvYcs21DafGHQqy0h/WOALfMv6KzB8f2YxsRERYR3PMxoh4R11I5S7pykEDxLqA7FXy6blKvJA65gh1UQ2xbBVe81EQjLFZsAtAeHD8SDhE0go1Gpt8Dj2wIi+q+EiKxhztrgRM3t7pKVbnNAEHDn4UmZTN0xns70T/AEmwmj6b8cqJrngc6KCRqmeLbu7VTsd0JJWLoU2mGHJu9Y7sJSqEidQbopmEkXTkmqSKg7Cbsph4Npya7mil8t2Dbj4LwvwXeXTJvUECiqSRX57kHoQpuyEqD8G4PsdcFV3CqqH89l0Oj00w7SVSOxsMvRtEYWp3/IMQoisl+qEIwfh8jP1WRHC7Icm8thTlmQaSTalD1JOum8n5LstO2Hlo/q02ijtQcL0LZPwfSJxxpRMo8imvgtQCCEyBdYJ5d3lZXwhvPKL+rRaMWmrhGnDxMqvIH67bISN0IQ0M0ODEJlctIxa8XHnHYa49Ep92tsooWFi5TMcoUyEEUwwGF4Nbb2NnqZwlviI79csOwl1EyvLW5DwZ46lrQldLxiGIda2WZ134tky5uEPaoJ/qvHrhGlAuLT26+8wC/HDld8YEEMPRIZhiDU15uwJmIgQVlqvPlqEAm8QfmgubemvyM9nWRBDD8RFhuqEElpzfCHxzgjTpeWPd/Tn1Tw0CYGJlV/eP1M9BAl25TH1ipQSdpJIXw2BJIvQWk0s3Dk0TKxYz2snBCOxsrz8aQdkWTA4V36nX1UMWxGZ7uKWzBtptMmDYaJB2Pz8EUgt+Vqm4Q1APZ0u7yTuwPST3acP05D7pSyJBr0Xo4msxBTu/GqEabNSqbTeW4SCSQhNbDY/3XnavnIFtDn/RggV4v6aqZCphiXRoCW/uonO8XfQzmZZJdQqvjC0TPyU2h0d8wDQRqjUc0DujCFTDX3brRKaJb/aRQD5M7Toa40pbyfMttW9NgB4ZYgRijlVri8asvlm6Gi4YrH+5Y+WOp5sGzOFP1UTl9RFtU+wWpwV7ITpmgAnjDqhVS6URY3Q9UpCJlOGVKo84guy3L1ZdQQpaN6eNKvNrZMnp6PR5ubTp7f5gu5hzSLM8gZhDc2lBqFr2QqZTOk3Srhr2lXLp1X7ijfc9eW7PGHTFyPsCRahVQ+VVY3Q9b0O2bdRJ5riQ9Ovk6XWpoDygctuF4h7wNoEUdfQJMwO0VSqAnokhHDlgpZQeQ0cFAS4ry1vfkIX7bWLBoy+hDBM1Uwzv/InWg7FRY8Y5UKWC+pyqFpYSw970CoSIEAkuCj07ITqr69w2OhQyKdOTJgQRFh6Hq4swThFIa6YIpnYtgizMJmq78j8n2yT4DCrUV63y+KC1wZiVKjV8FTStghJJpqE2az+h2DY9pgAJ0RY5PX7SYR0242QZGI7qwn4b+3VMC2ZToxQT6VCLYuZ6EfI12rz8z24MIz8VaHORtgIQUjdlhYfFVQX0zU+6x2lBVw4m07IssM2KUKurhKme4JQm8cu2WbhbTgFvoPottNX+vuGJklYfFswri9NDlM90RRunyEvQALkC3S3Q0dCSJ9LOeWawZS29S+OTFoQnp6dAfvOnhr9abgonUy1ALpGulo1/QM57tyDY9BFFzKXqnrocs0CIZt4ieV+jLCEbIsYxe9cbWES097MRAm5Yv2te+xRi3EYhlyoYT0Rolh/9JApIgli23yaNCFcyyj+FspHxloR9q4amk8iORh/S0/SwpBzfJaVKJPw95U03W3dRAsZR2HYdRrqbQvFiufi+5V0mjRVogIkfSDB+5XDrbXRrpcqcznzN4sHgDA7z1YDDUDWGA29Xkpb8hVk4VF8vAKntMMgkcoOGHbNm7YgKqtWPGuE2vIgo64x84XfIqUeh+gvrugrE0O20Vh4GAAw9C2YTPuHuorm8lJ2SF4nJQMydmuaQu8fsuwBm4Q9dAWNhlH99CFzFtUIw+4Bs22v6YQPa+gyKIhVUl41fiTLvLzbLTx8jK0CU79Y6H18xt5bJxRQxHQ2PV9wMHb1lX95NJLl093XuIGkzwK4EIYEZNqbMQnf8jhiOpsdqpAWpjzahbs18IubMj//x7dofygSPwtAVAT3Xwbo2wChHRFCpmu9gjoZhpzyzZHc/RF+gu94q5bN/vUfjHDvG+oNk/D3RAUYiOrSIrbpYlEOa702fFROHQv8j4X2/DD7w620/fYS8i268EBl+wmGEdzXFmAgKupcX2g7EVVKdY37VhN82bwFvkp/+Bt8+RdFIoUHtzZs5SuKO73ZK6K61QZX54dERlW3PoD//X3L/H7lwBdR/wAJdj2R3K3PdrOC+rKPjU1sQqS6KJv2JdSbF6xVjuQe4QBhahCCSE3TMq74bamZdmGEEQAGCdO6tYwh9GgZsz5l3qgL6Dse0UdK2MOUw1qX+SwVo+8NifqqIdpHRvR5C/YwLdras3l/H7Pptu/6hXpAZC76ICUUfYWrex57WbQt8AtCe+hlZFabZ/lOfzP1VQkFjOxoBftEX72Jx2vSYd16ghjZG2aJlLCj09o5/1012x0L0Z2sgKcA/S4lD0QCoboTqn5ExuTUSn+tZ22SMm5YRHiwAn6egnYLTy7nQfjWSahj8oV2b75Wqw3Bf9r2NtKOM04RozxXASOUdEL35F585EKohqtgyvmoyLQEHR0gPtM3PHRPsYE3oeS730rUjJEeiVXGM5j37ZCA8HXQnQs5n6RmjPZkDNzEVW9A6ehrQEBg4vpCiY4x4lPN8KoPkrb7nWai9O1Cv9T1pyGrn8zTMUZ9uAn1mpuk/LOQTPb7+8GOjZCf95OA0T9Woz+YjrJ1k47y+SRQfv1uMMT9dfXPfX2M/tA2/zOG4MtK179P6lp/HghRLqnvkJ+P4zjQjGL0S3udhaSp/oNuAEY1TJN+Po7jnCj/bSiYYvJJRP18kMF4t5/sbOd9GMdzjKnPuqLE/WMa2Olol7j+gh0RDMTObN7bx3GdmexJKB2VLANLswYie6QK6+DPraciMo7rbEivE4Sll9+jEWoi9vusOVXGCUmM4zvf0zVOJWUbSTEYYnL9M5uNct9G6GAc57nebgZu4CkGR2S0EXiYnLU/HcqoRHYsDUHEfCpK/3xv58MQk+vvGGzs2qPUzjje46AJdV866iw4rkdD3DYutL/+gqdlvEsmNBnHfWq5fSg6iiAqCzHZL1GGKqz4ZEKNcdxnQScSIoaIFkHCFW3Plsyv1x9Q1f8uaGk6225vWv77r+MGxOdRWBEkXVBn1vqF/vo7f0ZoYX674/qE/Qn8ozpWtrEXQdIVIYMRMn72YQQzYPBHlvN2DXbGD2gVfmcRJGoWsREwPrjrkXNUQNdhmExefTYJQCOhSht5HwN1GztW2YDfrpde7MtESJl/DgHz227D8OrhZADVs+ddiiARsYTZqBpJgJS7L5LaxMktSK8eTAoQIBb3XIogmbEzu43/oL9een53HzkyuXv3c1/jc7VwkoCJxOP/UkWoSZTcxkJVheyv9x98fv4C6Pm70rrOB98N8nNMFjCR+HKVhVAL1Y7jXQGYmtDfI8fopAETiQNGRI0x6VddOm6AE0sylg6vMgWqyrg9u13yyMBqTiI+MJhQmcC1M2BFVBlnOy6Q8EFnIEP1+xMp9E6VS33S9XgzqpDbkBItkuDHHfBjchAvfJ3eP/H8ZsCMqEJ2ACXA7JRUdfRvXeJ3cD41vgTMN8yRalJ2tiHYrM7qNjzz08gxqHYCRKqFacr1dxY6UxqCiM4D2kj1HlydaoQaetYPbqO3FkrTN1DTeGy8IAZq2umw10Y/vsHXi2KgpsM+w1yDQoPklFMoQQeD6BgX+hPvs2lU/hINY/6C8kGVDwahx2N+cHH5VB10BmFqR3/w9eKNP7t2zoMa2R8Mzi9W/nTV4dcBs5MA7xLYZ6l8+AZA0lqZh+4dTm+KFFTPvgArF3ww8/0FYN6XSxKcTpWfHZyXBiqnY89TZRt0zg8uLZ2p8s7hwflXCIqq9PX84PDyw+EqN3Y0NS7fkIsVK1asWLFixYoVK1asWLFixYoVK1asWLFixYrlr/8Btxk799kPtf0AAAAASUVORK5CYII="
            size="40"
            round={true}
          />
          <div className="flex items-center  ">
            <h1 className="font-bold">{tweet?.userDetails[0]?.name}</h1>
            <p className="text-gray-500 text-sm  ml-1">{`${
              tweet?.userDetails[0]?.username
            }. ${timeSince(tweet?.createdAt)}`}</p>
          </div>
        </div>
        <div className="mx-3">
          <p>{tweet?.description}</p>
        </div>
      </div>
      <div className="flex justify-between my-2 mx-3">
        <div className="flex items-center">
          <div className="p-2 hover:bg-green-200 rounded-full cursor-pointer">
            <FaRegComment size="18px" />
          </div>
          <p className="ml-1">0</p>
        </div>
        <div className="flex items-center">
          <div
            onClick={() => likeOrDislikeHandler(tweet?._id)}
            className="p-2 hover:bg-red-200 rounded-full cursor-pointer"
          >
            <FaRegHeart size="18px" />
          </div>
          <p className="ml-1">{tweet?.like?.length}</p>
        </div>
        <div className="flex items-center">
          <div
            onClick={() => bookmarkHandler(tweet?._id)}
            className="p-2 hover:bg-yellow-200 rounded-full cursor-pointer"
          >
            <FaRegBookmark size="17px" />
          </div>
          <p className="ml-1">{user?.bookmark?.length}</p>
        </div>
        {user?._id === tweet?.userId && (
          <div
            onClick={() => deleteTweetHandler(tweet?._id)}
            className="flex items-center"
          >
            <div className="p-2 hover:bg-red-300 rounded-full cursor-pointer">
              <MdOutlineDelete size="22px" />
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Tweet;
