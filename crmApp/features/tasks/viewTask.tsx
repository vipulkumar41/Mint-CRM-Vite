import React, { useState } from "react";
import {
  ChevronLeft,
  Pen,
  Users,
  Paperclip,
  Download,
  Bell,
  MessageCircle,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { cn } from "@/lib/utils";

// Placeholder data types for comments and attachments
interface Comment {
  id: number;
  user: string;
  avatar: string;
  date: string;
  time: string;
  text: string;
}

interface Attachment {
  id: number;
  name: string;
}

// Placeholder data to match the screenshot
const allComments: Comment[] = [
  {
    id: 1,
    user: "Nitin Sharma",
    avatar: "https://randomuser.me/api/portraits/men/4.jpg",
    date: "28 Jan 2026",
    time: "12:00 PM",
    text: "Added Akhilesh Singh as a Collaborator",
  },
  {
    id: 2,
    user: "Ethan Wang",
    avatar: "https://randomuser.me/api/portraits/men/32.jpg",
    date: "27 Jan 2026",
    time: "4:10 PM",
    text: "Smart home technology is revolutionizing everyday living, offering convenience and enhanced security for families.",
  },
  {
    id: 3,
    user: "Fatima Khan",
    avatar: "https://randomuser.me/api/portraits/women/44.jpg",
    date: "26 Jan 2026",
    time: "11:20 AM",
    text: "The push for diversity and inclusion in tech is not only a moral imperative but also a business necessity.",
  },
  {
    id: 4,
    user: "James Lee",
    avatar: "https://randomuser.me/api/portraits/men/50.jpg",
    date: "25 Jan 2026",
    time: "2:00 PM",
    text: "Increased digitalization in education is reshaping how students engage with learning materials and instructors.",
  },
  {
    id: 5,
    user: "Nina Gomez",
    avatar: "https://randomuser.me/api/portraits/women/68.jpg",
    date: "24 Jan 2026",
    time: "9:45 AM",
    text: "Health and wellness apps are becoming essential tools for people seeking to maintain balanced lifestyles.",
  },
  {
    id: 6,
    user: "Raj Patel",
    avatar: "https://randomuser.me/api/portraits/men/22.jpg",
    date: "23 Jan 2026",
    time: "3:15 PM",
    text: "The rise of remote work has transformed corporate culture, leading to new ways of collaboration and communication.",
  },
  {
    id: 7,
    user: "Emily Chen",
    avatar: "https://randomuser.me/api/portraits/women/35.jpg",
    date: "24 Jan 2026",
    time: "9:00 AM",
    text: "Sustainability has become a central focus for businesses, prompting innovative practices in resource management.",
  },
  {
    id: 8,
    user: "James Lee",
    avatar: "https://randomuser.me/api/portraits/men/50.jpg",
    date: "25 Jan 2026",
    time: "11:30 AM",
    text: "The integration of AI in customer service is reshaping user experiences, making interactions more efficient.",
  },
  {
    id: 9,
    user: "Aisha Khan",
    avatar: "https://randomuser.me/api/portraits/women/8.jpg",
    date: "26 Jan 2026",
    time: "1:45 PM",
    text: "The importance of mental health awareness in the workplace is gaining traction, fostering supportive environments.",
  },
  {
    id: 10,
    user: "Liam Johnson",
    avatar: "https://randomuser.me/api/portraits/men/15.jpg",
    date: "27 Jan 2026",
    time: "10:00 AM",
    text: "Financial literacy is a critical skill for navigating modern economies and making informed personal financial decisions.",
  },
];

const attachments: Attachment[] = [
  { id: 1, name: "Adhaar Card.pdf" },
  { id: 2, name: "Money Management.pdf" },
];


// Helper to get background and text color for the select trigger (closed state)
const getTriggerColorClasses = (status: string): string => {
  switch (status) {
    case "Pending":
      return "bg-yellow-400 text-yellow-900";
    case "In Progress":
      return "bg-blue-400 text-blue-900";
    case "On Hold":
      return "bg-orange-400 text-orange-900";
    case "Done":
      return "bg-green-400 text-green-900";
    default:
      return "bg-gray-200 text-gray-800";
  }
};

// Helper to get dot color for select items (open state)
const getDotColorClass = (status: string): string => {
  switch (status) {
    case "Pending":
              return "bg-yellow-600";

    case "In Progress":
      return "bg-blue-600";
    case "On Hold":
      return "bg-orange-500";
    case "Done":
      return "bg-green-600";
    default:
      return "bg-gray-500";
  }
};


const ViewTask: React.FC = () => {
  const [taskStatus, setTaskStatus] = useState("Pending");
  const [showAllComments, setShowAllComments] = useState(false);
  const [isOpen, setIsOpen] = useState(false);

  const visibleComments = showAllComments ? allComments : allComments.slice(0, 6);

  return (
    <div className="flex-1 p-8 bg-gray-50 dark:bg-gray-900 overflow-auto">
      <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700 h-full flex flex-col">
        {/* --- Top Bar --- */}
        <div className="flex items-center justify-between p-6 border-b border-gray-200 dark:border-gray-700">
          <div className="flex items-center space-x-4">
            <Button
              variant="ghost"
              size="icon"
              className="text-gray-500 hover:bg-gray-100 dark:hover:bg-gray-700"
            >
              <ChevronLeft className="w-5 h-5" />
            </Button>
<Select value={taskStatus} onValueChange={setTaskStatus} onOpenChange={setIsOpen}>
                  <SelectTrigger
                className={cn(
                  "w-[220px] h-9 text-sm font-medium border-0 shadow-none focus:ring-0  pl-4 pr-2", // Rounded-md for less rounded pill
                  getTriggerColorClasses(taskStatus),
                    !isOpen && "rounded-md"
                )}
              >
                <SelectValue placeholder="Status" />
              </SelectTrigger>
              <SelectContent className="bg-white dark:bg-gray-800 border-gray-200 dark:border-gray-700 shadow-lg">
                <SelectItem value="Pending" className="text-gray-700 dark:text-gray-200 text-sm focus:bg-gray-100 dark:focus:bg-gray-700 cursor-pointer">
                  <div className="flex items-center gap-2">
                    <span className={cn("w-2 h-2 rounded-full", getDotColorClass("Pending"))} />
                    Pending
                  </div>
                </SelectItem>
                <SelectItem value="In Progress" className="text-gray-700 dark:text-gray-200 text-sm focus:bg-gray-100 dark:focus:bg-gray-700 cursor-pointer">
                  <div className="flex items-center gap-2">
                    <span className={cn("w-2 h-2 rounded-full", getDotColorClass("In Progress"))} />
                    In Progress
                  </div>
                </SelectItem>
                <SelectItem value="On Hold" className="text-gray-700 dark:text-gray-200 text-sm focus:bg-gray-100 dark:focus:bg-gray-700 cursor-pointer">
                  <div className="flex items-center gap-2">
                    <span className={cn("w-2 h-2 rounded-full", getDotColorClass("On Hold"))} />
                    On Hold
                  </div>
                </SelectItem>
                <SelectItem value="Done" className="text-gray-700 dark:text-gray-200 text-sm focus:bg-gray-100 dark:focus:bg-gray-700 cursor-pointer">
                  <div className="flex items-center gap-2">
                    <span className={cn("w-2 h-2 rounded-full", getDotColorClass("Done"))} />
                    Done
                  </div>
                </SelectItem>
              </SelectContent>
            </Select>
            
            <div className="flex items-center -space-x-2 ml-2">
              <Avatar className="w-8 h-8 z-10 border-2 border-white dark:border-gray-800">
                <AvatarImage src="https://randomuser.me/api/portraits/men/1.jpg" />
                <AvatarFallback className="text-xs">CC</AvatarFallback>
              </Avatar>
              <Avatar className="w-8 h-8 z-20 border-2 border-white dark:border-gray-800">
                <AvatarImage src="https://randomuser.me/api/portraits/women/1.jpg" />
                <AvatarFallback className="text-xs">WW</AvatarFallback>
              </Avatar>
            </div>
            <span className="text-sm text-gray-600 dark:text-gray-400 font-medium ml-2">W +4</span>
          </div>
          <div className="flex items-center space-x-2">
            <Button variant="outline" className="flex items-center gap-2 h-9 px-4 text-sm font-medium border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-200 hover:bg-gray-50 dark:hover:bg-gray-700">
              <Pen className="w-4 h-4" />
              Edit
            </Button>
          </div>
        </div>

        {/* --- Main Content Area --- */}
        <div className="flex flex-1 p-6 space-x-8">
          {/* Left Side: Task Details & Comments */}
          <div className="flex-1 max-w-[calc(100%-320px)] h-full overflow-y-auto pr-4">
            <h1 className="text-2xl font-semibold mb-2 text-gray-900 dark:text-gray-50">Retirement Income Strategy</h1>
            <div className="text-gray-500 text-xs mb-6">
              Created by: <span className="text-gray-800 dark:text-gray-200 font-medium">Mukesh Saxena (Relationship Manager)</span> |
              Created Date: <span className="text-gray-800 dark:text-gray-200 font-medium">17 Dec 2025</span> |
              Last Acted Date: <span className="text-gray-800 dark:text-gray-200 font-medium">17 Jan 2025</span>
            </div>
            <p className="text-gray-700 dark:text-gray-300 mb-8 text-sm leading-relaxed">
              Diversification and risk management were key themes, underlining the importance of spreading investments to manage risk effectively. In line with performance expectations, we set realistic projections for future returns and explored potential impacts of different marketDiversification and risk management were key themes, underlining the importance of spreading investments to manage risk effectively. In line with performance expectations, we set realistic projections for future returns and explored potential impacts of different marketDiversification and risk management were key themes, underlining the importance of spreading investments to manage risk effectively. In line with performance expectations, we set realistic projections for future returns and explored potential impacts of different market
            </p>

            {/* Comment Section with Sticky Input */}
            <div className="bg-white dark:bg-gray-800 sticky top-0 z-10 py-2 -ml-4 -mr-4 px-4">
              <h2 className="text-lg font-semibold mb-4 text-gray-900 dark:text-gray-50">Comments & Activities</h2>
              <div className="relative mb-6">
                <Textarea
                  placeholder="Enter Comment"
                  rows={3}
                  className="resize-none pr-10 border-gray-300 dark:border-gray-600 focus:ring-blue-500 focus:border-blue-500 text-sm"
                />
                <Button
                  variant="ghost"
                  size="icon"
                  className="absolute bottom-4 right-2 text-gray-500 hover:bg-gray-100 dark:hover:bg-gray-700"
                >
                  <MessageCircle className="w-4 h-4" />
                </Button>
              </div>
              <div className="flex justify-end text-sm text-blue-600 font-medium cursor-pointer mb-6 hover:underline" onClick={() => setShowAllComments(!showAllComments)}>
                {showAllComments ? "Hide Activities" : "Show Activities"}
              </div>
            </div>

            {/* Comment List */}
            <div className="space-y-6">
              {visibleComments.map((comment) => (
                <div key={comment.id} className="flex items-start space-x-3">
                  <Avatar className="w-9 h-9">
                    <AvatarImage src={comment.avatar} />
                    <AvatarFallback className="text-xs">CN</AvatarFallback>
                  </Avatar>
                  <div className="flex-1">
                    <div className="flex items-center text-sm font-medium text-gray-900 dark:text-gray-100">
                      <span>{comment.user}</span>
                      <span className="ml-2 text-gray-500 font-normal text-xs">
                        {comment.date}, {comment.time}
                      </span>
                    </div>
                    <p className="text-gray-700 dark:text-gray-300 mt-1 text-sm">
                      {comment.text}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* --- Right Side: Sidebar --- */}
          <div className="w-72 flex-shrink-0">
            {/* Overview Section */}
            <div className="bg-gray-50 dark:bg-gray-900 p-5 rounded-lg border border-gray-200 dark:border-gray-700 mb-6">
              <h3 className="text-base font-semibold mb-4 text-gray-900 dark:text-gray-50">Overview</h3>
              <ul className="space-y-3 text-sm">
                <li className="flex justify-between">
                  <span className="text-gray-500 text-xs">Created For:</span>
                  <span className="font-medium text-gray-900 dark:text-gray-100 text-xs">Akhilesh Kumar / BHFC3558L</span>
                </li>
                <li className="flex justify-between">
                  <span className="text-gray-500 text-xs">Family Head:</span>
                  <span className="font-medium text-gray-900 dark:text-gray-100 text-xs">Abhijeet Kumar / ABFPC3558F</span>
                </li>
                <li className="flex justify-between">
                  <span className="text-gray-500 text-xs">Task Age:</span>
                  <span className="font-medium text-gray-900 dark:text-gray-100 text-xs">30 Days</span>
                </li>
                <li className="flex justify-between items-center">
                  <span className="text-gray-500 text-xs">Assigned To:</span>
                  <div className="flex items-center font-medium text-gray-900 dark:text-gray-100 text-xs">
                    <Avatar className="w-5 h-5 mr-1">
                      <AvatarImage src="https://randomuser.me/api/portraits/men/7.jpg" />
                      <AvatarFallback className="text-[10px]">DS</AvatarFallback>
                    </Avatar>
                    Dev Singh (Sub Broker)
                  </div>
                </li>
                <li className="flex justify-between items-center">
                  <span className="text-gray-500 text-xs">Priority:</span>
                  <span className="font-medium text-red-700 bg-red-100 dark:bg-red-900/20 dark:text-red-300 rounded-md px-2 py-0.5 text-xs">High</span>
                </li>
                <li className="flex justify-between">
                  <span className="text-gray-500 text-xs">Category:</span>
                  <span className="font-medium text-gray-900 dark:text-gray-100 text-xs">Gold: Mining</span>
                </li>
                <li className="flex justify-between items-center">
                  <span className="text-gray-500 text-xs">Due Date:</span>
                  <span className="font-medium text-orange-600 dark:text-orange-400 text-xs flex items-center gap-1">
                    <Bell className="w-3 h-3" /> 30 Mar 2025
                  </span>
                </li>
                <li className="flex justify-between">
                  <span className="text-gray-500 text-xs">Reminder:</span>
                  <span className="font-medium text-gray-900 dark:text-gray-100 text-xs">1 day before due date</span>
                </li>
              </ul>
            </div>

            {/* Attachments Section */}
            <div className="bg-gray-50 dark:bg-gray-900 p-5 rounded-lg border border-gray-200 dark:border-gray-700">
              <h3 className="text-base font-semibold mb-4 text-gray-900 dark:text-gray-50 flex items-center">
                Attachments <span className="text-gray-500 ml-2 text-sm font-normal">({attachments.length})</span>
              </h3>
              <ul className="space-y-4">
                {attachments.map((file) => (
                  <li key={file.id} className="flex items-center justify-between">
                    <div className="flex items-center gap-2 text-sm text-gray-800 dark:text-gray-200 font-medium">
                      <Paperclip className="w-4 h-4 text-gray-500" />
                      {file.name}
                    </div>
                    <Button variant="ghost" size="icon" className="text-gray-500 hover:bg-gray-100 dark:hover:bg-gray-700">
                      <Download className="w-4 h-4" />
                    </Button>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ViewTask;