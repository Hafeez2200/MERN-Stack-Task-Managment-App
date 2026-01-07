import React from "react";

const TaskCard = ({ data, seteditTaskId, seteditTaskDiv }) => {
  const showEditDiv = (e, id) => {
    e.preventDefault();
    window.sessionStorage.setItem("editTaskId", id);
    seteditTaskId(id);
    seteditTaskDiv("block");
  };

  const priorityConfig = {
    low: {
      badge: "text-emerald-700 bg-gradient-to-br from-emerald-50 to-emerald-100 border border-emerald-200",
      accent: "from-emerald-400 to-teal-500",
      glow: "group-hover:shadow-emerald-200"
    },
    medium: {
      badge: "text-amber-700 bg-gradient-to-br from-amber-50 to-yellow-100 border border-amber-200",
      accent: "from-amber-400 to-orange-500",
      glow: "group-hover:shadow-amber-200"
    },
    high: {
      badge: "text-rose-700 bg-gradient-to-br from-rose-50 to-red-100 border border-rose-200",
      accent: "from-rose-400 to-pink-500",
      glow: "group-hover:shadow-rose-200"
    }
  };

  const config = priorityConfig[data.priority] || priorityConfig.low;

  return (
    <button
      onClick={(event) => showEditDiv(event, data._id)}
      className={`relative bg-gradient-to-br from-white via-blue-50/30 to-purple-50/40 rounded-2xl px-6 py-5 w-full shadow-xl hover:shadow-2xl ${config.glow} transition-all duration-300 border-2 border-gray-200/80 hover:border-blue-400 hover:-translate-y-2 group text-left overflow-hidden backdrop-blur-sm`}
    >
      {/* Decorative corner accent - always visible */}
      <div className={`absolute top-0 right-0 w-40 h-40 bg-gradient-to-br ${config.accent} opacity-10 rounded-bl-full transform translate-x-16 -translate-y-16`}></div>
      
      {/* Decorative side bar - always visible */}
      <div className={`absolute left-0 top-0 bottom-0 w-2 bg-gradient-to-b ${config.accent} rounded-r-full opacity-60`}></div>
      
      {/* Top decorative dots */}
      <div className="absolute top-3 right-3 flex gap-1.5">
        <div className={`w-1.5 h-1.5 rounded-full bg-gradient-to-br ${config.accent} opacity-40`}></div>
        <div className={`w-1.5 h-1.5 rounded-full bg-gradient-to-br ${config.accent} opacity-30`}></div>
        <div className={`w-1.5 h-1.5 rounded-full bg-gradient-to-br ${config.accent} opacity-20`}></div>
      </div>

      <div className="relative z-10">
        <div className="flex items-start justify-between gap-3 mb-4">
          <h3 className="font-bold text-gray-900 group-hover:text-blue-600 transition-colors duration-200 flex-1 leading-snug text-base">
            {data.title}
          </h3>
          <span
            className={`text-xs font-bold px-3.5 py-1.5 rounded-full whitespace-nowrap shadow-md ${config.badge} transform group-hover:scale-110 transition-transform duration-200`}
          >
            {data.priority}
          </span>
        </div>

        {/* Gradient divider with dots - more prominent */}
        <div className="flex items-center gap-2 my-4">
          <div className={`w-2 h-2 rounded-full bg-gradient-to-r ${config.accent} shadow-lg`}></div>
          <div className={`flex-1 h-0.5 bg-gradient-to-r ${config.accent} opacity-40`}></div>
          <div className={`w-2 h-2 rounded-full bg-gradient-to-r ${config.accent} shadow-lg`}></div>
        </div>

        <p className="text-sm text-gray-700 leading-relaxed">
          {data.description}
        </p>

        {/* Bottom accent line - always visible */}
        <div className={`mt-4 h-1 bg-gradient-to-r ${config.accent} rounded-full opacity-30 group-hover:opacity-60 transition-opacity duration-300`}></div>
      </div>

      {/* Hover shine effect */}
      <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white to-transparent opacity-0 group-hover:opacity-10 transform -skew-x-12 group-hover:translate-x-full transition-all duration-700"></div>
    </button>
  );
};

export default TaskCard;