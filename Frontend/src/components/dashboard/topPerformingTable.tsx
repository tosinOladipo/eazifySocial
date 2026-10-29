import { posts } from "../../lib/data/postData";
import TopPerforminTableRow from "./topPerforminTableRow";

const TopPerformingTable = () => {
  return (
    <table className="w-full text-left text-xs text-gray-700">
      <thead className="bg-gray-100 text-xs text-gray-600">
        <tr>
          <th className="px-4 py-4 font-semibold">Post</th>
          <th className="px-4 py-4 font-semibold">Impressions</th>
          <th className="px-4 py-4 font-semibold">Likes</th>
          <th className="px-4 py-4 font-semibold">Post type</th>
          <th className="px-4 py-4 font-semibold">Published</th>
        </tr>
      </thead>

      <tbody>
        {posts.map((post, index) => (
          <TopPerforminTableRow post={post} key={index} />
        ))}
      </tbody>
    </table>
  );
};

export default TopPerformingTable;
