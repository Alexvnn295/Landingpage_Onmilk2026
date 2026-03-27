import CategorySidebar from "@/components/CategorySidebar";
import ContactForm from "@/components/ContactForm";
import Header from "@/components/Header";
import HeroBanner from "@/components/HeroBanner";
import QACard from "@/components/QACard";
import SearchHeader from "@/components/SearchHeader";
import { useEffect, useMemo, useState } from "react";
import { useLocation } from "wouter";

interface Category {
  id: string;
  name: string;
  description: string;
  icon: string;
}

interface Question {
  id: string;
  category: string;
  question: string;
  answer: string;
}

interface QAData {
  categories: Category[];
  questions: Question[];
}

/**
 * OnMilk Q&A Portal - Modern Enterprise Dashboard
 * Design: Navy Blue (#1e3a8a) + Emerald Green (#10b981)
 * Typography: Poppins (headings) + Inter (body)
 * Features: Search, category filter, responsive layout
 */
export default function Home() {
  const [qaData, setQaData] = useState<QAData | null>(null);
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [, setLocation] = useLocation();

  // Load Q&A data from JSON
  useEffect(() => {
    const loadData = async () => {
      try {
        const response = await fetch("/qa-data.json");
        const data = await response.json();
        setQaData(data);
      } catch (error) {
        console.error("Failed to load Q&A data:", error);
      } finally {
        setIsLoading(false);
      }
    };

    loadData();
  }, []);

  // Filter questions based on search term and selected category
  const filteredQuestions = useMemo(() => {
    if (!qaData) return [];

    return qaData.questions.filter((q) => {
      const matchesSearch =
        searchTerm === "" ||
        q.question.toLowerCase().includes(searchTerm.toLowerCase()) ||
        q.answer.toLowerCase().includes(searchTerm.toLowerCase());

      const matchesCategory =
        selectedCategory === null || q.category === selectedCategory;

      return matchesSearch && matchesCategory;
    });
  }, [qaData, searchTerm, selectedCategory]);

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background">
        <div className="text-center">
          <div className="inline-block animate-spin rounded-full h-12 w-12 border-b-2 border-primary mb-4"></div>
          <p className="font-sans text-gray-600">Đang tải dữ liệu...</p>
        </div>
      </div>
    );
  }

  if (!qaData) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background">
        <div className="text-center">
          <p className="font-sans text-red-600">Không thể tải dữ liệu Q&A</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <HeroBanner />
      <div id="qa-section">
        <SearchHeader
          searchTerm={searchTerm}
          onSearchChange={setSearchTerm}
          resultCount={filteredQuestions.length}
        />
      </div>

      <div className="flex flex-col lg:flex-row">
        <CategorySidebar
          categories={qaData.categories}
          selectedCategory={selectedCategory}
          onSelectCategory={setSelectedCategory}
        />

        <main className="flex-1 min-w-0">
          <div className="container py-6 lg:py-8">
            {filteredQuestions.length === 0 ? (
              <div className="text-center py-12">
                <p className="font-poppins font-semibold text-lg text-gray-600 mb-2">
                  Không tìm thấy câu hỏi
                </p>
                <p className="font-sans text-gray-500">
                  {searchTerm
                    ? `Thử tìm kiếm với từ khóa khác hoặc chọn phân loại khác`
                    : "Chọn một phân loại để bắt đầu"}
                </p>
              </div>
            ) : (
              <div className="space-y-4">
                {filteredQuestions.map((question) => (
                  <QACard
                    key={question.id}
                    id={question.id}
                    question={question.question}
                    answer={question.answer}
                    searchTerm={searchTerm}
                  />
                ))}
              </div>
            )}
          </div>
        </main>
      </div>

      {/* Contact Form Section */}
      <section id="contact-form" className="border-t border-border bg-secondary/50">
        <ContactForm />
      </section>

      {/* Footer */}
      <footer className="border-t border-border bg-sidebar">
        <div className="container py-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
            <div>
              <h3 className="font-poppins font-bold text-gray-900 mb-3">
                OnMilk Q&A Portal
              </h3>
              <p className="font-sans text-sm text-gray-600">
                Giải pháp IoT tiên tiến giám sát ngành công nghiệp sữa
              </p>
              <button
                onClick={() => setLocation("/product")}
                className="mt-4 font-sans text-sm text-primary hover:text-primary/80 font-semibold transition-colors"
              >
                → Xem Thông Tin Sản Phẩm
              </button>
            </div>
            <div>
              <h4 className="font-poppins font-semibold text-gray-900 mb-3">
                Liên Hệ
              </h4>
              <div className="space-y-2">
                <a href="mailto:info@oniot.vn" className="font-sans text-sm text-gray-600 hover:text-primary transition-colors flex items-center gap-2">
                  ✉️ info@oniot.vn
                </a>
                <a href="tel:+842583888999" className="font-sans text-sm text-gray-600 hover:text-primary transition-colors flex items-center gap-2">
                  📞 (+84) 258 3888 999
                </a>
                <p className="font-sans text-sm text-gray-600 flex items-center gap-2">
                  📍 Nha Trang, Khánh Hòa
                </p>
              </div>
            </div>
            <div>
              <h4 className="font-poppins font-semibold text-gray-900 mb-3">
                Thông Tin
              </h4>
              <p className="font-sans text-sm text-gray-600">
                © 2026 OnMilk - Powered by OnIoT
              </p>
              <p className="font-sans text-sm text-gray-500 mt-1">
                Nhatrang Hitech Company, Ltd.
              </p>
            </div>
          </div>
          <div className="border-t border-border pt-6 text-center">
            <p className="font-sans text-sm text-gray-500">
              Tài liệu kỹ thuật mật | Phiên bản 2.0
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
