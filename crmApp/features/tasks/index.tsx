import React, { useState } from "react";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { ClipboardList, Plus, Users, Landmark } from "lucide-react";
import CreateTaskForm from "./createTaskForm";
import ViewTask from "./viewTask";

// Reusable EmptyStateScreen component
interface EmptyStateScreenProps {
  title: string;
  description: string;
  icon: React.ElementType;
  onButtonClick?: () => void;
  buttonText?: string;
}

const EmptyStateScreen: React.FC<EmptyStateScreenProps> = ({
  title,
  description,
  icon: Icon,
  onButtonClick,
  buttonText,
}) => (
  <div className="flex flex-col items-center text-center max-w-sm mx-auto">
    <div className="p-3 mb-4 bg-gray-100 rounded-lg dark:bg-gray-800">
      <Icon className="w-8 h-8 text-gray-600 dark:text-gray-400" />
    </div>
    <h2 className="text-2xl font-semibold mb-2">{title}</h2>
    <p className="text-gray-500 dark:text-gray-400 mb-6">{description}</p>
    {onButtonClick && (
      <Button
        className="flex items-center justify-center gap-2 px-5 py-2.5 text-white font-medium rounded-lg shadow-sm hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 transition-colors duration-200"
        onClick={onButtonClick}
        variant="secondary"
      >
        <Plus className="w-5 h-5" />
        <span>{buttonText}</span>
      </Button>
    )}
  </div>
);

const Tasks: React.FC = () => {
  const [showCreateForm, setShowCreateForm] = useState<boolean>(false);

  return (
    <div>


        <div className="flex-1 flex w-full items-center">
          {showCreateForm ? (
            <CreateTaskForm />
          ) : (
                <div className="flex-1 flex flex-col p-4 justify-center items-center pb-16">
      <Tabs defaultValue="myTasks" className="w-full">
        <TabsList className="bg-gray-100 dark:bg-gray-800">
          <TabsTrigger value="myTasks">My Tasks</TabsTrigger>
          <TabsTrigger value="collaborations">Collaborations</TabsTrigger>
          <TabsTrigger value="teamTasks">Team Tasks</TabsTrigger>
        </TabsList>
            <div className="justify-start">
              <TabsContent value="myTasks">
                <EmptyStateScreen
                  title="Manage Your Tasks Here"
                  description="Create, assign, and complete your tasks efficiently."
                  icon={ClipboardList}
                  onButtonClick={() => setShowCreateForm(true)}
                  buttonText="Create Task"
                />
              </TabsContent>
              <TabsContent value="collaborations">
                <EmptyStateScreen
                  title="Manage Your Task Collaborations Here"
                  description="Create Tasks and stay updated on the leads you're collaborating on."
                  icon={Users}
                                    onButtonClick={() => setShowCreateForm(true)}
                  buttonText="Create Task"
                />
              </TabsContent>
              <TabsContent value="teamTasks">
                <EmptyStateScreen
                  title="Manage Team Tasks Here"
                  description="Keep track of all tasks assigned to and within your team."
                  icon={Landmark}
                                    onButtonClick={() => setShowCreateForm(true)}
                  buttonText="Create Task"
                />
              </TabsContent>
            </div>
            </Tabs>
            </div>
          )}
        </div>
        {/* <ViewTask /> */}
    </div>
  );
};

export default Tasks;