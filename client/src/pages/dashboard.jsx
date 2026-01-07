import React, { useEffect, useState } from "react";
import Header from "../component/Dashboard/header";
import AddTask from "../component/Dashboard/addTask";
import StackTitle from "../component/Dashboard/stackTitle";
import YetToStart from "../component/Dashboard/YetToStart";
import InProgress from "../component/Dashboard/InProgress";
import Completed from "../component/Dashboard/Completed";
import axios from "axios";
import EditTask from "../component/Dashboard/EditTask";

const Dashboard = () => {
  const [addTaskDiv, setaddTaskDiv] = useState("hidden");
  const [editTaskDiv, seteditTaskDiv] = useState("hidden");
  const [editTaskId, seteditTaskId] = useState(null);

  const [Tasks, setTasks] = useState();

  async function fetchuserDetails() {
    try {
      const res = await axios.get("http://localhost:1000/api/v1/userDetails", {
        withCredentials: true,
      });
      setTasks(res.data.tasks);
    } catch (error) {
      console.log(error);
    }
  }

  useEffect(() => {
    fetchuserDetails();
  }, []);
  
  

  return (
    <div className="w-full relative min-h-screen bg-gradient-to-br from-gray-10 via-purple-100 to-slate-200">
      
      <div className="bg-white shadow-sm border-b border-gray-100">
        <Header setaddTaskDiv={setaddTaskDiv} />
      </div>

      <div className="px-4 sm:px-6 lg:px-12 py-6 lg:py-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {/* Yet To Start Column */}
          <div className="flex flex-col">
            <div className="bg-white/80 backdrop-blur-sm rounded-2xl p-5 shadow-sm border border-gray-200/50 mb-4">
              <StackTitle title={"Yet To Start"} />
            </div>
            <div className="flex flex-col gap-4">
              {Tasks && (
                <YetToStart
                  task={Tasks.yetToStart}
                  seteditTaskId={seteditTaskId}
                  seteditTaskDiv={seteditTaskDiv}
                />
              )}
            </div>
          </div>

          {/* In Progress Column */}
          <div className="flex flex-col">
            <div className="bg-white/80 backdrop-blur-sm rounded-2xl p-5 shadow-sm border border-gray-200/50 mb-4">
              <StackTitle title={"In Progress"} />
            </div>
            <div className="flex flex-col gap-4">
              {Tasks && (
                <InProgress
                  task={Tasks.inProgress}
                  seteditTaskId={seteditTaskId}
                  seteditTaskDiv={seteditTaskDiv}
                />
              )}
            </div>
          </div>

          {/* Completed Column */}
          <div className="flex flex-col">
            <div className="bg-white/80 backdrop-blur-sm rounded-2xl p-5 shadow-sm border border-gray-200/50 mb-4">
              <StackTitle title={"Completed"} />
            </div>
            <div className="flex flex-col gap-4">
              {Tasks && (
                <Completed
                  task={Tasks.completed}
                  seteditTaskId={seteditTaskId}
                  seteditTaskDiv={seteditTaskDiv}
                />
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Add Task Modal */}
      <div className={`w-full ${addTaskDiv} block h-screen fixed top-0 bg-gray-900/60 backdrop-blur-sm z-40`}></div>
      <div className={`w-full ${addTaskDiv} h-screen fixed top-0 flex items-center justify-center z-50 p-4`}>
        <AddTask
          setaddTaskDiv={setaddTaskDiv}
          fetchuserDetails={fetchuserDetails}
        />
      </div>

      {/* Edit Task Modal */}
      {editTaskDiv === "block" && editTaskId && (
        <>
          <div className={`w-full ${editTaskDiv} block h-screen fixed top-0 bg-gray-900/60 backdrop-blur-sm z-40`}></div>
          <div className={`w-full ${editTaskDiv} h-screen fixed top-0 flex items-center justify-center z-50 p-4`}>
            <EditTask
              seteditTaskDiv={seteditTaskDiv}
              fetchuserDetails={fetchuserDetails}
              editTaskId={editTaskId}
            />
          </div>
        </>
      )}
    </div>
  );
};

export default Dashboard;