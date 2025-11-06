const Footer = () => {
  return (
    <footer className="bg-primary text-primary-foreground py-8 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto text-center">
        <p className="text-lg">
          &copy; {new Date().getFullYear()} Rohit K Manoj | All Rights Reserved
        </p>
      </div>
    </footer>
  );
};

export default Footer;
