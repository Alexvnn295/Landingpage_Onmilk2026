import { Search, X } from "lucide-react";
import { useEffect, useRef } from "react";

interface SearchHeaderProps {
  searchTerm: string;
  onSearchChange: (term: string) => void;
  resultCount: number;
}

export default function SearchHeader({
  searchTerm,
  onSearchChange,
  resultCount,
}: SearchHeaderProps) {
  const inputRef = useRef<HTMLInputElement>(null);

  // Focus search on Cmd+K or Ctrl+K
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === "k") {
        e.preventDefault();
        inputRef.current?.focus();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  return (
    <header className="border-b border-border bg-background sticky top-0 z-50">
      <div className="container py-6 lg:py-8">
        {/* Logo & Title */}
        <div className="mb-6">
          <h1 className="font-poppins font-bold text-3xl lg:text-4xl text-foreground mb-2">
            OnMilk Q&A Portal
          </h1>
          <p className="font-sans text-gray-600">
            Tìm kiếm câu trả lời cho giải pháp OnMilk–MIIIRMS Gateway
          </p>
        </div>

        {/* Search Bar */}
        <div className="relative">
          <Search
            size={20}
            className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none"
          />
          <input
            ref={inputRef}
            type="text"
            placeholder="Tìm kiếm câu hỏi... (Cmd+K)"
            value={searchTerm}
            onChange={(e) => onSearchChange(e.target.value)}
            className="w-full pl-12 pr-12 py-3 lg:py-4 border border-border rounded-lg bg-background text-foreground placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent font-sans text-base transition-all"
          />
          {searchTerm && (
            <button
              onClick={() => onSearchChange("")}
              className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600 transition-colors"
            >
              <X size={20} />
            </button>
          )}
        </div>

        {/* Result Count */}
        {searchTerm && (
          <p className="mt-3 font-sans text-sm text-gray-600">
            Tìm thấy <span className="font-semibold text-primary">{resultCount}</span> câu hỏi
          </p>
        )}
      </div>
    </header>
  );
}
