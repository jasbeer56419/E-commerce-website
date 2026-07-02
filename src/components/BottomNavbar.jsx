import { FiHome, FiHeart, FiGrid, FiUser } from "react-icons/fi";

const BottomNav = () => {
  return (
    <div className="fixed bottom-0 left-0 w-full bg-[#f5f2ea] border-t border-gray-300 md:hidden">
      <div className="grid grid-cols-4 py-3">
        <button className="flex flex-col items-center text-xs">
          <FiHome />
          <span>Home</span>
        </button>

        <button className="flex flex-col items-center text-xs">
          <FiHeart />
          <span>Wishlist</span>
        </button>

        <button className="flex flex-col items-center text-xs">
          <FiGrid />
          <span>Collections</span>
        </button>

        <button className="flex flex-col items-center text-xs">
          <FiUser />
          <span>Profile</span>
        </button>
      </div>
    </div>
  );
};

export default BottomNav;