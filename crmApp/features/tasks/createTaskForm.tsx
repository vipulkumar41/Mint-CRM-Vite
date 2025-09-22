
import React, { useState, useEffect } from 'react';
import { useForm, Controller } from 'react-hook-form';

// Local utility function to combine class names, replacing the external import
// This version is a basic implementation to avoid compilation errors.
function cn(...classNames) {
    return classNames.filter(Boolean).join(' ');
}

// --- Shadcn UI Components ---
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { Calendar } from "@/components/ui/calendar";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Checkbox } from "@/components/ui/checkbox";
import {
    Command,
    CommandEmpty,
    CommandGroup,
    CommandInput,
    CommandItem,
    CommandList,
} from "@/components/ui/command";

// --- Icons from lucide-react ---
import { Calendar as CalendarIcon, Search, Upload, Paperclip, X, ChevronDown, Check } from "lucide-react";
import { format } from "date-fns";
import CombinedSearchInput from '@/components/CombinedSearchInput';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { ComboBoxResponsive } from '@/components/ComboBox';
import SearchInput from '@/components/SearchInput';

// --- Main Create Task Form Component ---
const CreateTaskForm = () => {
    const [taskStatus, setTaskStatus] = useState("Pending");
      const [isOpen, setIsOpen] = useState(false);
    
    // State management using React Hook Form
    const { register, handleSubmit, control, formState: { errors, isSubmitting }, watch, setValue } = useForm({
        defaultValues: {
            title: '',
            description: '',
             createdFor: 'Bhavya Sharma / BHFC3558F',
            dueDate: null,
            reminder: false,
            reminderOn: 'due_date',
            reminderTime: '09:00',
            assignedTo: '',
            priority: 'medium',
            category: '',
            subCategory: '',
            attachments: [],
        }
    });

    const watchAttachments = watch("attachments");

    // Mock data for dropdowns
    const userOptions = [
        { value: 'nitish_sharma', label: 'Nitish Sharma' },
        { value: 'dev_kumar', label: 'Bhavya Sharma' },
        { value: 'mahesh_kapoor', label: 'Mahesh Kapoor' },
        { value: 'self', label: 'Self' },
    ];

    const categoryOptions = [
        { value: 'sales', label: 'Sales' },
        { value: 'meeting', label: 'Meeting' },
        { value: 'documentation', label: 'Documentation' },
        { value: 'call', label: 'Follow-up Call' },
        { value: 'support', label: 'Support' },
    ];

    const subCategoryOptions = [
        { value: 'assets', label: 'Assets' },
        { value: 'leads', label: 'Leads' },
        { value: 'kpi_monitoring', label: 'KPI Monitoring' },
    ];

    const priorityOptions = [
        { value: 'low', label: 'Low' },
        { value: 'medium', label: 'Medium' },
        { value: 'high', label: 'High' }
    ];

    // Mock collaborators for the UI
    const mockCollaborators = [
      { id: 'collab1', avatarUrl: 'https://placehold.co/40x40/FF5733/FFFFFF?text=A' },
      { id: 'collab2', avatarUrl: 'https://placehold.co/40x40/33CFFF/FFFFFF?text=B' },
      { id: 'collab3', avatarUrl: 'https://placehold.co/40x40/33FF57/FFFFFF?text=C' },
    ];

    const handleFileChange = (event) => {
        if (event.target.files) {
            const newFiles = Array.from(event.target.files).map(file => ({
                name: file.name,
                size: file.size,
            }));
            setValue('attachments', [...watchAttachments, ...newFiles]);
        }
    };

    const handleDeleteFile = (fileName) => {
        setValue('attachments', watchAttachments.filter(file => file.name !== fileName));
    };

    const handleFormSubmit = (data) => {
        return new Promise(resolve => {
            setTimeout(() => {
                console.log("Form Submitted:", data);
                // Use a mock alert for the purpose of this example
                console.log("Form submitted! Check the console for values.");
                resolve();
            }, 1000);
        });
    };

    const searchCategories = [
    'Client', 'Leads', 'User'
  ];

  // Example data source, this could be from anywhere.
  const searchData = [
    'Bhavya Sharma / BHFC3558F', 'Priya Singh / AGDC1234Y', 'Rohan Mehta / WXYZ9876T', 'Anjali Sharma / LMNO4567Z', 'Vikram Rathod / PQRS1234A', 'Sunita Gupta / UVWX5678B', 'Amit Patel / CDEF9012C', 'Deepika Iyer / GHIJ3456D', 'Aarav Verma / KMNP7890E', 'Isha Jain / QWER1234F', 'Mohit Agarwal / TYUI5678G', 'Kavita Reddy / OPAS3456H', 'Rajesh Mishra / DFGH7890I', 'Sneha Joshi / JKLC1234J', 'Arjun Shah / VBNM5678K', 'Neha Bhatt / ZXCV9012L', 'Karan Chauhan / POIU3456M', 'Pooja Kapoor / LKJH7890N', 'Suresh Nair / ASDF1234O', 'Meera Desai / GHJK5678P', 'Aditya Rao / QWET7890Q', 'Rina Das / YUIO1234R', 'Sameer Mukherjee / PLMK5678S', 'Diya Bose / OIJN9012T', 'Ankit Yadav / UHBG3456U', 'Tanvi Reddy / RFVC7890V', 'Manish Kumar / TGBN1234W', 'Shreya Singh / YHNM5678X', 'Varun Mehta / UJMK9012Y', 'Geeta Sharma / IKOL3456Z',
    'Rahul Singh / BHFPc3558E'
  ];

  const [selectedCategory, setSelectedCategory] = useState(searchCategories[0]);

  // Define the search handler function. This can fetch data from an API.
  const handleSearch = async (searchTerm) => {
    // Simulate API call delay
    await new Promise(resolve => setTimeout(resolve, 500));

    if (!searchTerm) return [];

    // Filter the data based on the search term
    const filteredData = searchData.filter(option =>
      option.toLowerCase().includes(searchTerm.toLowerCase())
    );

    return filteredData;
  };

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


    return (
        <div className="flex-1 bg-gray-50 dark:bg-gray-900 overflow-auto">
      <main className="bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700 h-full flex flex-col">
                <form onSubmit={handleSubmit(handleFormSubmit)} className="space-y-8 max-w-4xl p-8">
                    {/* --- Form Fields --- */}
                    <div className="grid w-full  gap-1.5">
                        <Label htmlFor="title" className="font-semibold">Title <span className="text-red-500">*</span></Label>
                        <Input id="title" type="text" placeholder="e.g. Asset Allocation meeting with Bhavya Sharma" {...register("title", { required: "Title is required" })} />
                         {errors.title && <p className="text-red-500 text-xs mt-1">{errors.title.message}</p>}
                    </div>

                    <div className="grid w-full items-center gap-1.5">
                        <Label htmlFor="description" className="font-semibold">Description</Label>
                        <Textarea id="description" placeholder="e.g. Today I had the pleasure of meeting with Mr Mahesh Kapoor to discuss and review his current investment" className="min-h-[100px]" {...register("description")} />
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-start">
                        <Controller name="createdFor" control={control} rules={{ required: "This field is required" }} render={({ field }) => (
                            <div className="grid w-full items-center gap-1.5">
                                <Label className="font-semibold">Created For <span className="text-red-500">*</span></Label>
                                <CombinedSearchInput
                                    categories={searchCategories}
                                    selectedCategory={selectedCategory}
                                    onCategoryChange={setSelectedCategory}
                                    value={field.value}
                                    onChange={field.onChange}
                                    onSearch={handleSearch}
                                    placeholder={`Search by ${selectedCategory}...`}
                                />
                                {errors.createdFor && <p className="text-red-500 text-xs mt-1">{errors.createdFor.message}</p>}
                            </div>
                        )}/>

                   <Controller
  name="assignedTo"
  control={control}
  rules={{ required: "This field is required" }}
  render={({ field }) => (
    <div className="relative grid w-full items-center gap-1.5">
      <Label className="font-semibold">
        Assigned To <span className="text-red-500">*</span>
      </Label>

      <SearchInput
        value={field.value || ""}
        onChange={field.onChange}
        placeholder="Search user..."
        onSearch={async (searchTerm) => {
          // simple local filter (case-insensitive)
          return userOptions
            .filter((u) =>
              u.label.toLowerCase().includes(searchTerm.toLowerCase())
            )
            .map((u) => u.label)
        }}
      />

      {errors.assignedTo && (
        <p className="text-red-500 text-xs mt-1">
          {errors.assignedTo.message}
        </p>
      )}
    </div>
  )}
/>

                        <div>
                            <Controller name="dueDate" control={control} rules={{ required: "Due date is required" }} render={({ field }) => (
                                 <div className="grid w-full items-center gap-1.5">
                                    <Label className="font-semibold">Due Date <span className="text-red-500">*</span></Label>
                                    <Popover><PopoverTrigger asChild><Button variant={"outline"} className={cn("w-full justify-start text-left font-normal", !field.value && "text-muted-foreground")}><CalendarIcon className="mr-2 h-4 w-4" />{field.value ? format(field.value, "PPP") : <span>Pick a date</span>}</Button></PopoverTrigger><PopoverContent className="w-auto p-0"><Calendar mode="single" selected={field.value} onSelect={field.onChange} initialFocus /></PopoverContent></Popover>
                                    {errors.dueDate && <p className="text-red-500 text-xs mt-1">{errors.dueDate.message}</p>}
                                </div>
                            )}/>
                            <div className="flex items-start flex-col space-y-3 mt-3">
                                <Controller name="reminder" control={control} render={({ field }) => (
                                    <div className="flex items-center space-x-2"><Checkbox id="reminder" checked={field.value} onCheckedChange={field.onChange} /><label htmlFor="reminder" className="text-sm font-medium">Send Reminder 1 day before due date</label></div>
                                )}/>
                            </div>
                        </div>
                            <div className="relative grid w-full items-center gap-1.5">
                               <Label className="font-semibold">Status</Label>

                        <Select value={taskStatus} onValueChange={setTaskStatus} onOpenChange={setIsOpen}>
                                          <SelectTrigger
                                        className={cn(
                                          "w-full h-9 text-sm font-medium border-0 shadow-none focus:ring-0  pl-4 pr-2", // Rounded-md for less rounded pill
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
                                    </div>
                                    
                    </div>

                    <Controller name="priority" control={control} render={({ field }) => (
                        <div className="grid w-full items-center gap-2">
                           <Label className="font-semibold">Priority</Label>
                           <RadioGroup onValueChange={field.onChange} defaultValue={field.value} className="flex items-center space-x-1">
                               {priorityOptions.map(option => (
                                    <Label key={option.value} htmlFor={`priority-${option.value}`} className={cn(`flex items-center justify-center w-24 h-9 rounded-md cursor-pointer border text-sm`, field.value === option.value ? (option.value === 'high' ? 'bg-red-100 border-red-500 text-red-700 font-semibold' : 'bg-primary/10 border-primary text-primary font-semibold') : 'border-input bg-transparent')}>
                                       <RadioGroupItem value={option.value} id={`priority-${option.value}`} className="sr-only" />
                                       <span>{option.label}</span>
                                   </Label>
                               ))}
                           </RadioGroup>
                        </div>
                    )}/>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
  <Controller
    name="category"
    control={control}
    render={({ field }) => (
      <div className="grid w-full items-center gap-1.5">
        <Label className="font-semibold">Category</Label>
        <ComboBoxResponsive
          options={categoryOptions}
          value={field.value}
          onChange={field.onChange}
          label="Category"
        />
      </div>
    )}
  />

  <Controller
    name="subCategory"
    control={control}
    render={({ field }) => (
      <div className="grid w-full items-center gap-1.5">
        <Label className="font-semibold">Sub Category</Label>
        <ComboBoxResponsive
          options={subCategoryOptions}
          value={field.value}
          onChange={field.onChange}
          label="Sub Category"
        />
      </div>
    )}
  />
</div>


                    <div className="grid w-full items-center gap-1.5">
                        <Label className="font-semibold">Collaborators</Label>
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
                    </div>

                    <div className="grid w-full items-center gap-2">
                        <div className="flex justify-between items-center">
                            <Label className="font-semibold">Attachments</Label>
                             <Button type="button" variant="ghost" size="sm" onClick={() => document.getElementById('file-upload').click()} className="text-primary gap-2">
                                <Upload className="w-4 h-4" />
                                <span>Upload</span>
                            </Button>
                             <input type="file" id="file-upload" multiple onChange={handleFileChange} className="hidden" />
                        </div>
                        <div className="space-y-2">
                            {watchAttachments.map((file, index) => (
                                <div key={index} className="flex items-center justify-between p-2 border rounded-md bg-muted/50">
                                    <div className="flex items-center gap-2">
                                        <Paperclip className="w-4 h-4 text-muted-foreground" />
                                        <span className="text-sm font-medium">{file.name}</span>
                                    </div>
                                    <Button type="button" variant="ghost" size="icon" onClick={() => handleDeleteFile(file.name)}>
                                        <X className="w-4 h-4 text-muted-foreground" />
                                    </Button>
                                </div>
                            ))}
                        </div>
                    </div>

                    <div className="flex justify-end items-center gap-4 pt-6 mt-4 border-t border-border">
                        <Button type="button" variant="outline" className="w-28">Cancel</Button>
                        <Button type="submit" disabled={isSubmitting} className="w-28">{isSubmitting ? 'Creating...' : 'Create'}</Button>
                    </div>
                </form>
            </main>
        </div>
    );
};

export default CreateTaskForm;
