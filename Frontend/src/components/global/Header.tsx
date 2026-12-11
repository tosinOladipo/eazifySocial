type headerProps = {
  title: string;
  description: string;
};

const Header = ({ title, description }: headerProps) => {
  return (
    <div>
      <p className="font-bold text-xl">{title}</p>
      <p className="text-gray-500">{description}</p>
    </div>
  );
};

export default Header;
