import { FaHeart } from "react-icons/fa6";
import { getPostTypeColor } from "../../lib/utils";
import { IoMdEye } from "react-icons/io";

type PostType = {
  postImg: string;
  caption: string;
  postType: "image" | "carousel" | "Reel";
  impresssion: number;
  likes: number;
  avartar: string;
  username: string;
};

const TopPerforminTableRow = ({
  post,
  key,
}: {
  post: PostType;
  key: number;
}) => {
  const bgcolor = getPostTypeColor(post.postType);

  return (
    <tr
      key={key}
      className="border-b border-gray-200 odd:bg-white even:bg-gray-100 text-xs"
    >
      <td className="px-4 py-2 font-medium text-gray-900">
        <div className="w-10 h-10 rounded-md">
          <img src={post.postImg} alt="" className="rounded-md" />
        </div>
      </td>
      <td className="px-4 py-2">
        <div className="flex flex-row gap-1 items-center">
          <div className="w-5 h-5 text-center text-white rounded-full bg-fuchsia-400 flex items-center justify-center">
            <IoMdEye size={12} />
          </div>
          <span>{post.impresssion}</span>
        </div>
      </td>
      <td className="px-4 py-4">
        <div className="flex flex-row gap-1 items-center">
          <div className="w-5 h-5 text-center text-white rounded-full bg-purple-400 flex items-center justify-center">
            <FaHeart size={12} />
          </div>
          <span>{post.impresssion}</span>
        </div>
      </td>
      <td className="px-4 py-4">
        <span
          className={`rounded-full px-3 py-1 text-xs font-medium ${bgcolor}`}
        >
          {post.postType}
        </span>
      </td>
      <td className="px-4 py-4">
        <span>{post.impresssion}</span>
      </td>
    </tr>
  );
};

export default TopPerforminTableRow;
