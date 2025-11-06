// import React from "react";
// import { Menu, CalendarDays, User } from "lucide-react";

// interface HeaderProps {
//   onToggleSidebar?: () => void;
//   username?: string;
// }

// const Header: React.FC<HeaderProps> = ({
//   onToggleSidebar,
//   username = "Mukhlim Kurowo",
// }) => {
//   const date = new Date().toLocaleDateString("en-US", {
//     weekday: "short",
//     day: "2-digit",
//     month: "short",
//     year: "numeric",
//   });

//   return (
//     <header className="sticky top-0 z-20 flex items-center justify-between w-full px-4 py-3 bg-gray-900/80 text-white backdrop-blur-md border-b border-gray-800/60">
//       {/* 🔹 Left: Burger menu + Title */}
//       <div className="flex items-center gap-3">
//         <button
//           onClick={onToggleSidebar}
//           className="p-2 rounded-md hover:bg-gray-700/60 active:scale-95 transition-all"
//           title="Toggle sidebar"
//         >
//           <Menu size={20} />
//         </button>
//         <h1 className="text-lg font-semibold tracking-wide">Dashboard</h1>
//       </div>

//       {/* 🔹 Center: Search bar (optional) */}
//       <div className="flex-1 max-w-md mx-4 hidden md:flex">
//         <input
//           type="text"
//           placeholder="Search..."
//           className="w-full px-3 py-2 rounded-md bg-gray-800/70 text-gray-200 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-gray-600"
//         />
//       </div>

//       {/* 🔹 Right: Date + User */}
//       <div className="flex items-center gap-4">
//         <div className="hidden sm:flex items-center gap-2 text-gray-300 text-sm">
//           <CalendarDays size={16} />
//           <span>{date}</span>
//         </div>
//         <div className="flex items-center gap-2">
//           <div className="w-9 h-9 rounded-full bg-gray-700 flex items-center justify-center">
//             <User size={18} />
//           </div>
//           <span className="hidden sm:inline text-sm font-medium">{username}</span>
//         </div>
//       </div>
//     </header>
//   );
// };

// export default Header;
