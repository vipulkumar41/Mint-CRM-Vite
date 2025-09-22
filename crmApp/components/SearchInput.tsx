import React, { useState, useEffect, useRef, FC, ChangeEvent } from 'react';
import { Search, Loader2 } from 'lucide-react';
import { ScrollArea } from "@/components/ui/scroll-area";

// --- A generic debounce hook ---
function useDebounce<T>(value: T, delay: number): T {
  const [debouncedValue, setDebouncedValue] = useState<T>(value);
  useEffect(() => {
    const handler = setTimeout(() => setDebouncedValue(value), delay);
    return () => clearTimeout(handler);
  }, [value, delay]);
  return debouncedValue;
}

interface SearchInputProps {
  value: string;
  onChange: (value: string) => void;
  onSearch: (searchTerm: string) => Promise<string[]>;
  placeholder?: string;
}

const SearchInput: FC<SearchInputProps> = ({
  value,
  onChange,
  onSearch,
  placeholder = "Search..."
}) => {
  const [searchTerm, setSearchTerm] = useState<string>('');
  const [searchResults, setSearchResults] = useState<string[]>([]);
  const [isDropdownOpen, setIsDropdownOpen] = useState<boolean>(false);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const debouncedSearchTerm = useDebounce(searchTerm, 500);
  const componentRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const performSearch = async () => {
      if (debouncedSearchTerm.length >= 3) {
        setIsLoading(true);
        setSearchResults([]);
        try {
          const results = await onSearch(debouncedSearchTerm);
          setSearchResults(results);
        } catch (error) {
          console.error("Search failed:", error);
        } finally {
          setIsLoading(false);
        }
      } else {
        setSearchResults([]);
      }
    };
    performSearch();
  }, [debouncedSearchTerm, onSearch]);

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (componentRef.current && !componentRef.current.contains(event.target as Node)) {
        setIsDropdownOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleSelectSearchResult = (option: string) => {
    onChange(option);
    setSearchTerm('');
    setIsDropdownOpen(false);
  };

  const handleInputChange = (e: ChangeEvent<HTMLInputElement>) => {
    setSearchTerm(e.target.value);
    if (e.target.value === '') {
      onChange('');
    }
  };

  return (
    <div className="relative flex-grow" ref={componentRef}>
      <input
        type="text"
        value={searchTerm || value}
        onChange={handleInputChange}
        onFocus={() => setIsDropdownOpen(true)}
        placeholder={placeholder}
        className="w-full pl-4 pr-10 py-2 text-card-foreground text-sm bg-transparent border border-input rounded-md focus:outline-none dark:text-gray-200 dark:bg-gray-800 dark:border-gray-600"
      />
      <Search className="w-4 h-4 text-muted-foreground absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none dark:text-gray-400" />
      {isDropdownOpen && searchTerm.length > 0 && (
        <div className="absolute z-10 w-full mt-2 bg-card border border-border rounded-md shadow-lg top-full left-0 dark:bg-gray-700 dark:border-gray-600">
          <ScrollArea className="h-auto max-h-[180px]">
            <ul className="p-1 text-sm">
              {isLoading && (
                <li className="px-4 py-2 flex items-center justify-center text-muted-foreground dark:text-gray-400">
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" /> Searching...
                </li>
              )}
              {!isLoading && debouncedSearchTerm.length < 3 && (
                <li className="px-4 py-2 text-center text-muted-foreground dark:text-gray-400">
                  Keep typing... (min 3 chars)
                </li>
              )}
              {!isLoading && debouncedSearchTerm.length >= 3 && searchResults.length === 0 && (
                <li className="px-4 py-2 text-center text-muted-foreground dark:text-gray-400">
                  No results found.
                </li>
              )}
              {!isLoading && searchResults.map((option, index) => (
                <li
                  key={index}
                  onClick={() => handleSelectSearchResult(option)}
                  className="px-3 py-2 text-card-foreground cursor-pointer hover:bg-accent rounded-sm dark:text-gray-300 dark:hover:bg-gray-600"
                >
                  {option}
                </li>
              ))}
            </ul>
          </ScrollArea>
        </div>
      )}
    </div>
  );
};

export default SearchInput;
