import { Cpu, TrendingUp, Wrench, Zap } from "lucide-react";

interface Category {
  id: string;
  name: string;
  description: string;
  icon: string;
}

interface CategorySidebarProps {
  categories: Category[];
  selectedCategory: string | null;
  onSelectCategory: (categoryId: string | null) => void;
}

const iconMap: Record<string, React.ReactNode> = {
  TrendingUp: <TrendingUp size={20} />,
  Cpu: <Cpu size={20} />,
  Zap: <Zap size={20} />,
  Wrench: <Wrench size={20} />,
};

export default function CategorySidebar({
  categories,
  selectedCategory,
  onSelectCategory,
}: CategorySidebarProps) {
  return (
    <aside className="w-full lg:w-64 flex-shrink-0 border-b lg:border-b-0 lg:border-r border-border bg-sidebar">
      <div className="p-4 lg:p-6">
        <h2 className="font-poppins font-bold text-lg text-sidebar-foreground mb-6">
          Phân Loại
        </h2>

        <div className="space-y-2">
          {/* All Categories button */}
          <button
            onClick={() => onSelectCategory(null)}
            className={`w-full text-left px-4 py-3 rounded-lg font-sans font-medium text-sm transition-all duration-200 ${
              selectedCategory === null
                ? "bg-sidebar-accent text-sidebar-accent-foreground shadow-sm"
                : "text-sidebar-foreground hover:bg-secondary"
            }`}
          >
            Tất Cả Câu Hỏi
          </button>

          {/* Category buttons */}
          {categories.map((category) => (
            <button
              key={category.id}
              onClick={() => onSelectCategory(category.id)}
              className={`w-full text-left px-4 py-3 rounded-lg transition-all duration-200 ${
                selectedCategory === category.id
                  ? "bg-sidebar-accent text-sidebar-accent-foreground shadow-sm"
                  : "text-sidebar-foreground hover:bg-secondary"
              }`}
            >
              <div className="flex items-center gap-3">
                <span className={selectedCategory === category.id ? "text-sidebar-accent-foreground" : "text-primary"}>
                  {iconMap[category.icon]}
                </span>
                <div className="flex-1 min-w-0">
                  <p className="font-poppins font-semibold text-sm truncate">
                    {category.name}
                  </p>
                  <p className="font-sans text-xs opacity-75 line-clamp-1">
                    {category.description}
                  </p>
                </div>
              </div>
            </button>
          ))}
        </div>
      </div>
    </aside>
  );
}
