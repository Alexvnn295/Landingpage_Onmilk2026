import ContactForm from "@/components/ContactForm";
import Header from "@/components/Header";
import ProductDetails from "@/components/ProductDetails";
import ProductOverview from "@/components/ProductOverview";
import RMSSystemSection from "@/components/RMSSystemSection";
import { useEffect, useState } from "react";
import { useLocation } from "wouter";

/**
 * Product Info Page - Thông tin sản phẩm chi tiết
 * Hiển thị tổng quan, tính năng, thông số kỹ thuật và triển khai
 */
export default function ProductInfo() {
  const [productInfo, setProductInfo] = useState<any>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [, setLocation] = useLocation();

  useEffect(() => {
    const loadProductInfo = async () => {
      try {
        const response = await fetch("/product-info.json");
        const data = await response.json();
        setProductInfo(data);
      } catch (error) {
        console.error("Failed to load product info:", error);
      } finally {
        setIsLoading(false);
      }
    };

    loadProductInfo();
  }, []);

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background">
        <div className="text-center">
          <div className="inline-block animate-spin rounded-full h-12 w-12 border-b-2 border-primary mb-4"></div>
          <p className="font-sans text-gray-600">Đang tải thông tin sản phẩm...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <Header />

      {/* Product Overview */}
      <ProductOverview productInfo={productInfo} />

      {/* Product Details */}
      <ProductDetails productInfo={productInfo} />

      {/* RMS System Section */}
      <RMSSystemSection />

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
