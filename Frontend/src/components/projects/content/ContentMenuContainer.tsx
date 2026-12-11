import { Link } from "react-router-dom";
import { contents } from "../../../lib/data/content";
import ContentMenuItem from "./ContentMenuItem";

const ContentMenuContainer = () => {
  return (
    <div className="grid grid-cols-4 gap-4">
      {contents.map((content, index) => (
        <Link to={content.url} key={index}>
          <ContentMenuItem {...content} />
        </Link>
      ))}
    </div>
  );
};

export default ContentMenuContainer;
