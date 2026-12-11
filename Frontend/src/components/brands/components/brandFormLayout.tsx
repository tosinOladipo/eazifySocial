interface BrandFormLayoutProps {
  children: React.ReactNode;
  className?: string;
}

const BrandFormLayout = ({ children, className }: BrandFormLayoutProps) => {
  return (
    <section className={`${className} flex flex-col mx-auto rounded-2xl p-5`}>
      {children}
    </section>
  );
};

export default BrandFormLayout;
