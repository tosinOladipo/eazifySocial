type avatar = {
  avatarImage: string;
};

const ProjectAvatars = ({ avatarImage }: avatar) => {
  return (
    <div className="w-7 h-7 border-2 border-white rounded-full -ml-2">
      <img
        className="w-full h-full object-cover rounded-full"
        src={avatarImage}
        alt="avatar"
      />
    </div>
  );
};

export default ProjectAvatars;
