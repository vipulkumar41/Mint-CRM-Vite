import { Button } from "@/components/ui/button";
import { Plus } from "lucide-react";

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

export default EmptyStateScreen