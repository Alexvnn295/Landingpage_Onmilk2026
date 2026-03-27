import { ChevronRight } from "lucide-react";

interface ProductDetailsProps {
  productInfo: any;
}

export default function ProductDetails({ productInfo }: ProductDetailsProps) {
  if (!productInfo) return null;

  const {
    coreCapabilities,
    systemArchitecture,
    technicalSpecs,
    hardwareVersions,
    deploymentInfo,
    customers,
  } = productInfo;

  return (
    <div className="bg-background">
      {/* Core Capabilities */}
      <section className="border-b border-border">
        <div className="container py-12 lg:py-16">
          <h2 className="font-poppins font-bold text-3xl text-foreground mb-12">
            Chức Năng Cốt Lõi
          </h2>
          <div className="grid md:grid-cols-3 gap-8">
            {coreCapabilities.map((capability: any, idx: number) => (
              <div key={idx} className="flex gap-4">
                <div className="flex-shrink-0 mt-1">
                  <div className="flex items-center justify-center h-8 w-8 rounded-full bg-primary text-white font-poppins font-bold text-sm">
                    {idx + 1}
                  </div>
                </div>
                <div className="flex-1 min-w-0">
                  <h3 className="font-poppins font-semibold text-foreground mb-2">
                    {capability.title}
                  </h3>
                  <p className="font-sans text-sm text-gray-600">
                    {capability.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* System Architecture */}
      <section className="border-b border-border bg-secondary/50">
        <div className="container py-12 lg:py-16">
          <h2 className="font-poppins font-bold text-3xl text-foreground mb-12">
            Kiến Trúc Hệ Thống
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-7 items-start gap-4">
            {systemArchitecture.map((item: any, idx: number) => (
              <>
                <div key={`step-${idx}`} className="flex flex-col items-center text-center md:col-span-1">
                  <div className="flex items-center justify-center h-16 w-16 rounded-full bg-primary text-white font-poppins font-bold text-xl mb-4 flex-shrink-0">
                    {item.step}
                  </div>
                  <h3 className="font-poppins font-semibold text-foreground mb-2 min-h-[2rem] flex items-center">
                    {item.title}
                  </h3>
                  <p className="font-sans text-sm text-gray-600">
                    {item.description}
                  </p>
                </div>
                {idx < systemArchitecture.length - 1 && (
                  <div key={`arrow-${idx}`} className="hidden md:flex items-center justify-center md:col-span-1 pt-5">
                    <ChevronRight className="text-gray-400" size={32} />
                  </div>
                )}
              </>
            ))}
          </div>

          {/* RMS Gateway Working Model Diagram */}
          <div className="mt-12 flex justify-center">
            <img
              src="/RMS-GATEWAY-MODEL-1024x548.png"
              alt="Working Model of RMS System - Sơ đồ kiến trúc hệ thống RMS Gateway"
              className="w-full max-w-4xl h-auto rounded-lg shadow-lg border border-border"
            />
          </div>
        </div>
      </section>

      {/* Technical Specifications */}
      <section className="border-b border-border">
        <div className="container py-12 lg:py-16">
          <h2 className="font-poppins font-bold text-3xl text-foreground mb-12">
            Thông Số Kỹ Thuật
          </h2>
          <div className="grid md:grid-cols-3 gap-8">
            {Object.values(technicalSpecs).map((spec: any, idx: number) => (
              <div key={idx} className="border border-border rounded-lg p-6">
                <h3 className="font-poppins font-semibold text-foreground mb-4">
                  {spec.title}
                </h3>
                <ul className="space-y-3">
                  {spec.specs.map((item: string, itemIdx: number) => (
                    <li key={itemIdx} className="flex gap-3">
                      <span className="flex-shrink-0 text-accent font-bold">•</span>
                      <span className="font-sans text-sm text-gray-600">{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Hardware Versions */}
      <section className="border-b border-border bg-secondary/50">
        <div className="container py-12 lg:py-16">
          <h2 className="font-poppins font-bold text-3xl text-foreground mb-12">
            Phiên Bản Phần Cứng
          </h2>
          <div className="grid md:grid-cols-2 gap-8">
            {hardwareVersions.map((version: any, idx: number) => (
              <div key={idx} className="border border-border rounded-lg p-8 bg-background">
                <h3 className="font-poppins font-bold text-2xl text-primary mb-2">
                  {version.version}
                </h3>
                <p className="font-sans text-sm text-gray-600 mb-4">
                  {version.design}
                </p>
                <div className="mb-6 pb-6 border-b border-border">
                  <p className="font-poppins font-semibold text-foreground text-sm mb-2">
                    Phù Hợp Với
                  </p>
                  <p className="font-sans text-sm text-gray-600">
                    {version.suitable}
                  </p>
                </div>
                <div>
                  <p className="font-poppins font-semibold text-foreground text-sm mb-3">
                    Tính Năng
                  </p>
                  <ul className="space-y-2">
                    {version.features.map((feature: string, featureIdx: number) => (
                      <li key={featureIdx} className="flex gap-2">
                        <span className="flex-shrink-0 text-accent">✓</span>
                        <span className="font-sans text-sm text-gray-600">{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Deployment Info */}
      <section className="border-b border-border">
        <div className="container py-12 lg:py-16">
          <h2 className="font-poppins font-bold text-3xl text-foreground mb-4">
            {deploymentInfo.title}
          </h2>
          <p className="font-sans text-gray-600 mb-8">
            {deploymentInfo.description}
          </p>
          <div className="grid md:grid-cols-3 gap-6">
            {deploymentInfo.locations.map((location: any, idx: number) => (
              <div key={idx} className="border border-border rounded-lg p-6 text-center">
                <h3 className="font-poppins font-semibold text-foreground mb-2">
                  {location.region}
                </h3>
                <p className="font-sans text-sm text-gray-600">
                  {location.count}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Customers */}
      <section className="bg-secondary/50">
        <div className="container py-12 lg:py-16">
          <h2 className="font-poppins font-bold text-3xl text-foreground mb-12 text-center">
            Khách Hàng Tin Tưởng
          </h2>
          <div className="grid md:grid-cols-3 gap-8">
            {customers.map((customer: any, idx: number) => (
              <div key={idx} className="border border-border rounded-lg p-8 bg-background text-center">
                <h3 className="font-poppins font-bold text-2xl text-primary mb-4">
                  {customer.name}
                </h3>
                <div className="mb-4 pb-4 border-b border-border">
                  <p className="font-sans text-sm text-gray-600">
                    <span className="font-semibold text-foreground">{customer.quantity}</span> đơn vị
                  </p>
                </div>
                <p className="font-sans text-xs text-gray-500">
                  {customer.version}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
