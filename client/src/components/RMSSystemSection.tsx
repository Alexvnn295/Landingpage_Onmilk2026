import { CheckCircle2, Download, Zap } from "lucide-react";

/**
 * RMS System Section Component
 * Hiển thị thông tin chi tiết về hệ thống RMS Gateway
 * Design: Modern Enterprise Dashboard
 */
export default function RMSSystemSection() {
  const features = [
    {
      icon: "📊",
      title: "Đọc Dữ Liệu MIII",
      description: "Đọc dữ liệu từ máy MIII điều khiển bồn sữa của Mueller (RS485)",
    },
    {
      icon: "⚖️",
      title: "Cân Khối Lượng",
      description: "Đọc dữ liệu từ cân khối lượng sữa trong bồn (RS232)",
    },
    {
      icon: "🌡️",
      title: "Cảm Biến Nhiệt Độ",
      description: "Đọc dữ liệu từ cảm biến nhiệt độ PT100 (4-20mA)",
    },
    {
      icon: "🔔",
      title: "Cảnh Báo Thông Minh",
      description: "Đưa ra các cảnh báo theo kịch bản sử dụng với báo động loa (DO)",
    },
    {
      icon: "🌐",
      title: "Giao Tiếp Ethernet",
      description: "Giao tiếp với server qua Ethernet bằng giao thức MQTT",
    },
    {
      icon: "⚡",
      title: "Cập Nhật FOTA",
      description: "Hỗ trợ cập nhật Firmware Over The Air (FOTA)",
    },
  ];

  const versions = [
    {
      version: "Version 0.8",
      tech: "Arduino Atmega2560 + Ethernet Shield (W5500)",
      year: "2017",
    },
    {
      version: "Version 0.9",
      tech: "Arduino Atmega2560 + STM32F4 + Ethernet Shield (W5500)",
      year: "2018",
    },
    {
      version: "Version 1.0",
      tech: "STM32F4 + W5500 (Thiết kế lại phần cứng)",
      year: "2018",
    },
  ];

  const documents = [
    {
      title: "Datasheet MIII RMS GATEWAY v2",
      type: "PDF",
      icon: "📄",
      downloadUrl: "/MIII RMS GATEWAY VERSION 2 - specs.pdf",
    },
    {
      title: "Hướng dẫn lắp đặt RMS Gateway v1",
      type: "PDF",
      icon: "📋",
      downloadUrl: "/RMS_installation_guide_KR.pdf",
    },
    {
      title: "Hướng dẫn lắp đặt RMS Gateway v2",
      type: "PDF",
      icon: "📋",
      downloadUrl: "/RMS_installation_guide_KR_v2.pdf",
    },
    {
      title: "MIII Diagnostics Software",
      type: "Software",
      icon: "💾",
      downloadUrl: "/MIII_DIAGNOSTICS_SOFTWARE.pdf",
    },
  ];

  const handleDownload = (doc: typeof documents[0]) => {
    const link = document.createElement("a");
    link.href = doc.downloadUrl;
    link.download = doc.downloadUrl.split("/").pop() || doc.title;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="bg-background">
      {/* Section 1: RMS System Overview */}
      <section className="border-b border-border">
        <div className="container py-12 lg:py-16">
          <div className="max-w-3xl mx-auto text-center mb-12">
            <h2 className="font-poppins font-bold text-3xl lg:text-4xl text-foreground mb-4">
              Hệ Thống RMS Gateway
            </h2>
            <p className="font-sans text-lg text-gray-600 mb-6">
              Giải pháp thu thập dữ liệu bồn sữa toàn diện, được phát triển bởi Nhatrang Hitech và triển khai thành công tại các trang trại lớn như Sữa Cô Gái Hà Lan (FCV) và AgriRobotech.
            </p>
            <div className="inline-flex items-center gap-2 bg-accent/10 px-4 py-2 rounded-lg">
              <Zap size={18} className="text-accent" />
              <span className="font-sans font-semibold text-accent">
                Dự án 6 tháng (11/2017 - 4/2018)
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* Section 2: Core Features */}
      <section className="border-b border-border bg-secondary/50">
        <div className="container py-12 lg:py-16">
          <h2 className="font-poppins font-bold text-3xl text-foreground mb-12 text-center">
            Tính Năng Cốt Lõi
          </h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {features.map((feature, idx) => (
              <div key={idx} className="bg-background border border-border rounded-lg p-6">
                <div className="text-4xl mb-4">{feature.icon}</div>
                <h3 className="font-poppins font-semibold text-foreground mb-2">
                  {feature.title}
                </h3>
                <p className="font-sans text-sm text-gray-600">
                  {feature.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Section 3: Hardware Evolution */}
      <section className="border-b border-border">
        <div className="container py-12 lg:py-16">
          <h2 className="font-poppins font-bold text-3xl text-foreground mb-12 text-center">
            Quá Trình Phát Triển Phần Cứng
          </h2>
          <div className="grid md:grid-cols-3 gap-8">
            {versions.map((v, idx) => (
              <div key={idx} className="relative">
                {/* Timeline connector */}
                {idx < versions.length - 1 && (
                  <div className="hidden md:block absolute top-8 left-full w-8 h-0.5 bg-gradient-to-r from-primary to-transparent"></div>
                )}

                <div className="bg-gradient-to-br from-blue-50 to-background border-2 border-primary rounded-lg p-6">
                  <div className="flex items-center gap-3 mb-4">
                    <div className="w-8 h-8 rounded-full bg-primary text-white flex items-center justify-center font-poppins font-bold text-sm">
                      {idx + 1}
                    </div>
                    <h3 className="font-poppins font-bold text-foreground">
                      {v.version}
                    </h3>
                  </div>
                  <p className="font-sans text-sm text-gray-600 mb-3">
                    {v.tech}
                  </p>
                  <span className="inline-block bg-primary/10 text-primary font-sans text-xs font-semibold px-3 py-1 rounded-full">
                    {v.year}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Section 4: Data Reporting */}
      <section className="border-b border-border bg-secondary/50">
        <div className="container py-12 lg:py-16">
          <h2 className="font-poppins font-bold text-3xl text-foreground mb-8 text-center">
            Dữ Liệu Báo Cáo Thời Gian Thực
          </h2>
          <div className="max-w-2xl mx-auto">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {[
                { label: "Sự Kiện", icon: "📢" },
                { label: "Nhiệt Độ", icon: "🌡️" },
                { label: "Cân Nặng Bồn Sữa", icon: "⚖️" },
              ].map((item, idx) => (
                <div
                  key={idx}
                  className="bg-background border border-border rounded-lg p-6 text-center"
                >
                  <div className="text-4xl mb-3">{item.icon}</div>
                  <p className="font-poppins font-semibold text-foreground">
                    {item.label}
                  </p>
                  <p className="font-sans text-xs text-gray-600 mt-2">
                    Cập nhật theo thời gian thực
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Section 5: Documentation & Resources */}
      <section className="border-b border-border">
        <div className="container py-12 lg:py-16">
          <h2 className="font-poppins font-bold text-3xl text-foreground mb-12 text-center">
            Tài Liệu & Tài Nguyên
          </h2>
          <div className="grid md:grid-cols-2 gap-6">
            {documents.map((doc, idx) => (
              <button
                key={idx}
                onClick={() => handleDownload(doc)}
                className="flex items-center gap-4 p-6 border border-border rounded-lg hover:bg-secondary/50 hover:border-primary/30 transition-all cursor-pointer group text-left w-full"
              >
                <div className="text-3xl">{doc.icon}</div>
                <div className="flex-1 min-w-0">
                  <h3 className="font-poppins font-semibold text-foreground group-hover:text-primary transition-colors">
                    {doc.title}
                  </h3>
                  <p className="font-sans text-sm text-gray-600">{doc.type}</p>
                </div>
                <div className="flex flex-col items-center gap-1">
                  <Download
                    size={20}
                    className="text-gray-400 group-hover:text-primary group-hover:animate-bounce transition-colors flex-shrink-0"
                  />
                  <span className="font-sans text-xs text-gray-400 group-hover:text-primary transition-colors">
                    Tải về
                  </span>
                </div>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Section 6: Partners & Customers */}
      <section className="bg-gradient-to-b from-background to-secondary/50">
        <div className="container py-12 lg:py-16">
          <h2 className="font-poppins font-bold text-3xl text-foreground mb-12 text-center">
            Đối Tác & Khách Hàng
          </h2>
          <div className="grid md:grid-cols-2 gap-8">
            {/* Customers */}
            <div>
              <h3 className="font-poppins font-bold text-xl text-foreground mb-6 flex items-center gap-2">
                <CheckCircle2 size={24} className="text-accent" />
                Khách Hàng Cuối
              </h3>
              <div className="space-y-4">
                {[
                  { name: "Sữa Cô Gái Hà Lan (FCV)", location: "Việt Nam" },
                  { name: "AgriRobotech", location: "Hàn Quốc" },
                ].map((customer, idx) => (
                  <div key={idx} className="flex items-start gap-3 p-4 bg-background border border-border rounded-lg">
                    <span className="text-2xl">🏢</span>
                    <div>
                      <p className="font-poppins font-semibold text-foreground">
                        {customer.name}
                      </p>
                      <p className="font-sans text-sm text-gray-600">
                        {customer.location}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Partners */}
            <div>
              <h3 className="font-poppins font-bold text-xl text-foreground mb-6 flex items-center gap-2">
                <CheckCircle2 size={24} className="text-primary" />
                Đối Tác
              </h3>
              <div className="space-y-4">
                {[
                  { name: "Paul Mueller", location: "Hà Lan, Việt Nam" },
                  { name: "Hurry Up Software", location: "Việt Nam" },
                ].map((partner, idx) => (
                  <div key={idx} className="flex items-start gap-3 p-4 bg-background border border-border rounded-lg">
                    <span className="text-2xl">🤝</span>
                    <div>
                      <p className="font-poppins font-semibold text-foreground">
                        {partner.name}
                      </p>
                      <p className="font-sans text-sm text-gray-600">
                        {partner.location}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Section 7: Benefits */}
      <section className="border-t border-border">
        <div className="container py-12 lg:py-16">
          <h2 className="font-poppins font-bold text-3xl text-foreground mb-8 text-center">
            Lợi Ích Chính
          </h2>
          <div className="max-w-3xl mx-auto">
            <div className="space-y-4">
              {[
                "Quản lý quy trình nhận sữa/quản lý sữa tại bồn chính xác hơn",
                "Nâng cao chất lượng sữa thông qua giám sát liên tục",
                "Giảm thiểu sai sót trong quá trình xử lý sữa",
                "Tăng hiệu suất vận hành trang trại",
                "Dễ dàng tích hợp với các hệ thống hiện có",
              ].map((benefit, idx) => (
                <div
                  key={idx}
                  className="flex items-center gap-4 p-4 bg-secondary/50 rounded-lg border border-border"
                >
                  <CheckCircle2 size={24} className="text-accent flex-shrink-0" />
                  <p className="font-sans text-gray-700">{benefit}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
