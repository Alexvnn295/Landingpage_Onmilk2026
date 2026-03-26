import { ChevronDown } from "lucide-react";
import { useState } from "react";
import { Streamdown } from "streamdown";

interface QACardProps {
  id: string;
  question: string;
  answer: string;
  searchTerm?: string;
}

export default function QACard({ id, question, answer, searchTerm }: QACardProps) {
  const [isOpen, setIsOpen] = useState(false);

  // Highlight search term in question
  const highlightText = (text: string, term?: string) => {
    if (!term || term.length === 0) return text;
    
    const regex = new RegExp(`(${term})`, "gi");
    const parts = text.split(regex);
    
    return parts.map((part, idx) => 
      regex.test(part) ? (
        <span key={idx} className="bg-yellow-100 font-semibold text-gray-900">
          {part}
        </span>
      ) : (
        <span key={idx}>{part}</span>
      )
    );
  };

  return (
    <div
      key={id}
      className="border border-border rounded-lg overflow-hidden hover:shadow-md transition-shadow duration-200"
    >
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="w-full px-6 py-4 flex items-start justify-between gap-4 hover:bg-secondary transition-colors text-left"
      >
        <div className="flex-1 min-w-0">
          <h3 className="font-poppins font-semibold text-gray-900 text-base leading-tight">
            {highlightText(question, searchTerm)}
          </h3>
        </div>
        <ChevronDown
          size={20}
          className={`flex-shrink-0 text-primary transition-transform duration-200 ${
            isOpen ? "rotate-180" : ""
          }`}
        />
      </button>

      {isOpen && (
        <div className="border-t border-border px-6 py-4 bg-background">
          <div className="prose prose-sm max-w-none text-gray-700 font-sans text-sm leading-relaxed">
            <Streamdown>{answer}</Streamdown>
          </div>
        </div>
      )}
    </div>
  );
}
