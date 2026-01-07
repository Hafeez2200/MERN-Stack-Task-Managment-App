import React from "react";
import { Clock, Zap, CheckCircle } from "lucide-react";

const StackTitle = ({ title }) => {
  // Icon and color configuration for each status
  const titleConfig = {
    "Yet To Start": {
      icon: Clock,
      gradient: "from-blue-500 to-cyan-500",
      bgGradient: "from-blue-50 to-cyan-50",
      textColor: "text-blue-700",
      iconBg: "bg-gradient-to-br from-blue-500 to-cyan-500"
    },
    "In Progress": {
      icon: Zap,
      gradient: "from-purple-500 to-pink-500",
      bgGradient: "from-purple-50 to-pink-50",
      textColor: "text-purple-700",
      iconBg: "bg-gradient-to-br from-purple-500 to-pink-500"
    },
    "Completed": {
      icon: CheckCircle,
      gradient: "from-emerald-500 to-teal-500",
      bgGradient: "from-emerald-50 to-teal-50",
      textColor: "text-emerald-700",
      iconBg: "bg-gradient-to-br from-emerald-500 to-teal-500"
    }
  };

  const config = titleConfig[title] || titleConfig["Yet To Start"];
  const IconComponent = config.icon;

  return (
    <div className="relative">
      {/* Main title container */}
      <div className={`flex items-center justify-between gap-3 bg-gradient-to-r ${config.bgGradient} rounded-xl p-3 border-2 border-white/80 shadow-md`}>
        {/* Icon container */}
        <div className={`${config.iconBg} p-2 rounded-lg text-white shadow-lg`}>
          <IconComponent size={20} strokeWidth={2.5} />
        </div>
        
        {/* Title text */}
        <h1 className={`font-bold ${config.textColor} text-lg flex-1 text-center tracking-wide`}>
          {title}
        </h1>
        
        {/* Decorative element */}
        {title === "Yet To Start" ? (
            <div className="flex gap-1">
          <div className={`w-1.5 h-6 bg-gradient-to-b ${config.gradient} rounded-full`}></div>
          <div className={`w-1.5 h-6 bg-gradient-to-b ${config.gradient} rounded-full opacity-40`}></div>
          <div className={`w-1.5 h-6 bg-gradient-to-b ${config.gradient} rounded-full opacity-20`}></div>
        </div>
          ) : title === "In Progress" ? (
            <div className="flex gap-1">
          <div className={`w-1.5 h-6 bg-gradient-to-b ${config.gradient} rounded-full`}></div>
          <div className={`w-1.5 h-6 bg-gradient-to-b ${config.gradient} rounded-full opacity-70`}></div>
          <div className={`w-1.5 h-6 bg-gradient-to-b ${config.gradient} rounded-full opacity-50`}></div>
        </div>
          ):(
            <div className="flex gap-1">
          <div className={`w-1.5 h-6 bg-gradient-to-b ${config.gradient} rounded-full`}></div>
          <div className={`w-1.5 h-6 bg-gradient-to-b ${config.gradient} rounded-full`}></div>
          <div className={`w-1.5 h-6 bg-gradient-to-b ${config.gradient} rounded-full`}></div>
        </div>
          )}
        
      </div>
      
      {/* Bottom decorative line */}
      <div className={`mt-3 h-1 bg-gradient-to-r ${config.gradient} rounded-full shadow-sm`}></div>
    </div>
  );
};

export default StackTitle;