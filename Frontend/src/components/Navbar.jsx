const Navbar = ({ user }) => {
  return (
    <div className="w-full bg-white border-b border-gray-200 px-3 sm:px-4 py-2 sm:py-3 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-2 sm:gap-0 shadow-sm">
      <h1 className="text-base sm:text-lg md:text-xl font-bold text-gray-800 leading-tight">
        TAC Services <span className="block sm:inline text-sm sm:text-base md:text-lg">Pvt. Ltd</span>
      </h1>

      <div className="text-gray-600 text-xs sm:text-sm truncate max-w-full">
        Welcome,&nbsp;
        <span className="font-semibold text-gray-800">{user.name}</span>&nbsp;
        ({user.role})
      </div>
    </div>
  );
};

export default Navbar;
