import avatar1 from "../../assets/images/avatar-1.png";
import avatar2 from "../../assets/images/avatar-2.png";
import avatar3 from "../../assets/images/avatar-3.png";

import post1 from "../../assets/posts/post-1.png";
import post2 from "../../assets/posts/post-2.png";

type PostType = {
  postImg: string;
  caption: string;
  postType: "image" | "carousel" | "Reel";
  impresssion: number;
  likes: number;
  avartar: string;
  username: string;

};


export const posts: PostType[] = [
  { 
    postImg: post1, 
    caption: "lorem ipsum dolor sit amet consectetur adipisicing elit. Quisquam, quod.", 
    postType: "image", 
    likes: 23, 
    avartar: avatar1, 
    username:"jhon_doe",
    impresssion:123,
  },
  { 
    postImg: post2, 
    caption: "lorem ipsum dolor sit amet consectetur adipisicing elit. Quisquam, quod.", 
    postType: "carousel", 
    likes: 23, 
    avartar: avatar2, 
    username:"jhon_doe",
    impresssion:123,
  },
    { 
    postImg: post1, 
    caption: "lorem ipsum dolor sit amet consectetur adipisicing elit. Quisquam, quod.", 
    postType: "Reel", 
    likes: 23, 
    avartar: avatar3, 
    username:"jhon_doe",
    impresssion:123,
  },
];