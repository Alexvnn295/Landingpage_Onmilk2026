import { ArrowRight } from "lucide-react";
import { useLocation } from "wouter";

/**
 * Hero Banner Component
 * Hiển thị banner hình ảnh OnMilk với CTA
 */
export default function HeroBanner() {
  const [, setLocation] = useLocation();

  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-blue-50 to-background">
      <div className="container py-8 lg:py-12">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
          {/* Left Content */}
          <div className="flex flex-col justify-center">
            <div className="inline-flex items-center gap-2 mb-4 w-fit">
              <div className="w-6 h-6 rounded-full bg-accent flex items-center justify-center">
                <span className="text-white text-xs font-bold">✓</span>
              </div>
              <span className="font-sans text-sm font-semibold text-accent">
                Giải pháp IoT tiên tiến
              </span>
            </div>

            <h1 className="font-poppins font-bold text-4xl lg:text-5xl text-foreground mb-4 leading-tight">
              OnMilk
              <br />
              <span className="text-primary">Always-On Monitoring</span>
            </h1>

            <p className="font-sans text-lg text-gray-600 mb-6 leading-relaxed">
              Hệ thống giám sát điểm thu sữa theo thời gian thực. Được hỗ trợ bởi nền tảng OnIoT của công ty Nhatrang Hitech.
            </p>

            <div className="flex flex-col sm:flex-row gap-4">
              <button
                onClick={() => setLocation("/product")}
                className="flex items-center justify-center gap-2 bg-primary hover:bg-primary/90 text-white font-poppins font-semibold px-8 py-3 rounded-lg transition-all"
              >
                Xem Chi Tiết Sản Phẩm
                <ArrowRight size={20} />
              </button>
              <button
                onClick={() => {
                  const contactForm = document.getElementById("contact-form");
                  contactForm?.scrollIntoView({ behavior: "smooth" });
                }}
                className="flex items-center justify-center gap-2 border-2 border-primary text-primary hover:bg-primary/5 font-poppins font-semibold px-8 py-3 rounded-lg transition-all"
              >
                Yêu Cầu Tư Vấn
              </button>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-4 mt-8 pt-8 border-t border-border">
              <div>
                <p className="font-poppins font-bold text-2xl text-primary">480+</p>
                <p className="font-sans text-sm text-gray-600">Đơn vị triển khai</p>
              </div>
              <div>
                <p className="font-poppins font-bold text-2xl text-primary">24/7</p>
                <p className="font-sans text-sm text-gray-600">Giám sát liên tục</p>
              </div>
              <div>
                <p className="font-poppins font-bold text-2xl text-primary">15 phút</p>
                <p className="font-sans text-sm text-gray-600">Chu kỳ ghi dữ liệu</p>
              </div>
            </div>
          </div>

          {/* Right Image */}
          <div className="flex items-center justify-center">
            <img
              src="https://d2xsxph8kpxj0f.cloudfront.net/310519663290952750/CTW3iaTDTAbAtTdryWGci4/Banner_285aefd6.jpg"
              alt="OnMilk Always-On Monitoring System"
              className="w-full h-auto rounded-lg shadow-lg"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
