// import React, { useState } from "react";
// import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
// import { ClipboardList, Plus, Users, Landmark } from "lucide-react";
// import CreateTaskForm from "./createTaskForm";
// import ViewTask from "./viewTask";
// import EmptyStateScreen from "@/components/emptyScreen";
// import { useNavigate } from "react-router";

// const tabsData = [
//   {
//     value: "myTasks",
//     trigger: "My Tasks",
//     title: "Manage Your Tasks Here",
//     description: "Create, assign, and complete your tasks efficiently.",
//     icon: ClipboardList,
//   },
//   {
//     value: "collaborations",
//     trigger: "Collaborations",
//     title: "Manage Your Task Collaborations Here",
//     description: "Create Tasks and stay updated on the leads you're collaborating on.",
//     icon: Users,
//   },
//   {
//     value: "teamTasks",
//     trigger: "Team Tasks",
//     title: "Manage Team Tasks Here",
//     description: "Keep track of all tasks assigned to and within your team.",
//     icon: Landmark,
//   },
// ];

// const Tasks: React.FC = () => {
//   const [showCreateForm, setShowCreateForm] = useState<boolean>(false);
// const navigate = useNavigate();

//   return (
//     <div>
//       <div className="flex-1 flex w-full items-center">
//         {showCreateForm ? (
//           <CreateTaskForm />
//         ) : (
//           <div className="flex-1 flex flex-col p-4 justify-center items-center pb-16">
//       <Tabs defaultValue="myTasks" className="w-full">
//         <TabsList className="bg-gray-100 dark:bg-gray-800">
//           {tabsData.map((tab) => (
//             <TabsTrigger key={tab.value} value={tab.value}>
//               {tab.trigger}
//             </TabsTrigger>
//           ))}
//         </TabsList>
//         <div className="justify-start">
//           {tabsData.map((tab) => (
//             <TabsContent key={tab.value} value={tab.value}>
//               <EmptyStateScreen
//                 title={tab.title}
//                 description={tab.description}
//                 icon={tab.icon}
//   onButtonClick={() => navigate('/tasks/create')}
//                 buttonText="Create Task"
//               />
//             </TabsContent>
//           ))}
//         </div>
//       </Tabs>
//     </div>
//         )}
//       </div>
//       {/* <ViewTask /> */}
//     </div>
//   );
// };

// export default Tasks;



import React, { Fragment, useState } from 'react';
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { ClipboardList, Users, Landmark, Filter } from "lucide-react";
import EmptyStateScreen from "@/components/emptyScreen";
import { useNavigate, Outlet } from "react-router-dom"; // Import Outlet
import tasksData from "./data/tasks.json"; 
import { DataTable } from './table/data-table';
import { columns } from './table/columns';
import Cascade from '@/components/cascade';
const tabsData = [
  {
    value: "myTasks",
    trigger: "My Tasks",
    title: "Manage Your Tasks Here",
    description: "Create, assign, and complete your tasks efficiently.",
    icon: ClipboardList,
  },
  {
    value: "collaborations",
    trigger: "Collaborations",
    title: "Manage Your Task Collaborations Here",
    description: "Create Tasks and stay updated on the leads you're collaborating on.",
    icon: Users,
  },
  {
    value: "teamTasks",
    trigger: "Team Tasks",
    title: "Manage Team Tasks Here",
    description: "Keep track of all tasks assigned to and within your team.",
    icon: Landmark,
  },
];

const tasks = tasksData;

const Tasks: React.FC = () => {
  const navigate = useNavigate();
    const [isSheetOpen, setIsSheetOpen] = useState<boolean>(true);
  const [selectedTodoId, setSelectedTodoId] = useState<string | null>('todo-1');

  const handleOpenSheet = (id: string) => {
    setSelectedTodoId(id);
    setIsSheetOpen(true);
  };

  const handleCloseSheet = () => {
    setIsSheetOpen(false);
    setSelectedTodoId(null);
  };


  // Determine if a child route is active. If so, render the Outlet.
  // This is a simple check; a more robust solution might use useMatch.
  const isChildRouteActive = window.location.pathname.endsWith('/create') || window.location.pathname.endsWith('/view');

  if (isChildRouteActive) {
    return <Outlet />; // Render the nested route component (e.g., CreateTaskForm)
  }

  return (
  <div>
      <div className="flex-1 flex w-full items-center">
        <div className="flex-1 flex flex-col p-4 justify-center items-center pb-16">
          <Tabs defaultValue="myTasks" className="w-full">
            <TabsList className="bg-gray-100 dark:bg-gray-800">
              {tabsData.map((tab) => (
                <TabsTrigger key={tab.value} value={tab.value}>
                  {tab.trigger}
                </TabsTrigger>
              ))}
            </TabsList>
            <div className="justify-start">
              <TabsContent value="myTasks">
                {tasks.length > 0 ? (
                  <Fragment>
                  <DataTable data={tasks} columns={columns} />
                        <Cascade
        isOpen={isSheetOpen}
        onClose={handleCloseSheet}
      >
        <div>sdcfksncjksndjknsdjnjsdnj</div>
        </Cascade>
                  </Fragment>
                ) : (
                  <EmptyStateScreen
                    title="Manage Your Tasks Here"
                    description="Create, assign, and complete your tasks efficiently."
                    icon={ClipboardList}
                    onButtonClick={() => navigate("/tasks/create")}
                    buttonText="Create Task"
                  />
                )}
              </TabsContent>
              {/* Render other tabs here */}
              <TabsContent value="collaborations">...</TabsContent>
              <TabsContent value="teamTasks">...</TabsContent>
            </div>
          </Tabs>
        </div>
      </div>
    </div>
  );
};

export default Tasks;