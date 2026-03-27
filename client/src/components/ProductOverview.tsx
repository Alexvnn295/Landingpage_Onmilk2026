import { Cpu, Database, Globe, Radio, Thermometer, Wrench, Zap } from "lucide-react";

interface ProductOverviewProps {
  productInfo: any;
}

const iconMap: Record<string, React.ReactNode> = {
  Thermometer: <Thermometer size={24} />,
  Radio: <Radio size={24} />,
  Bell: <Zap size={24} />,
  Database: <Database size={24} />,
  Wrench: <Wrench size={24} />,
  Globe: <Globe size={24} />,
};

export default function ProductOverview({ productInfo }: ProductOverviewProps) {
  if (!productInfo) return null;

  const { productOverview, keyMetrics, highlightedFeatures, benefits } = productInfo;

  return (
    <div className="bg-background">
      {/* Hero Section */}
      <section className="border-b border-border">
        <div className="container py-12 lg:py-16">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
            <div>
              <p className="font-sans text-sm font-semibold text-accent mb-2">
                {productOverview.version}
              </p>
              <h1 className="font-poppins font-bold text-4xl lg:text-5xl text-foreground mb-4">
                {productOverview.title}
              </h1>
              <p className="font-sans text-lg text-gray-600 mb-6">
                {productOverview.subtitle}
              </p>
              <p className="font-sans text-base text-gray-700 leading-relaxed">
                {productOverview.description}
              </p>
            </div>
            <div className="flex items-center justify-center">
              <img
                src="/rms2-768x331.png"
                alt="RMS Gateway - Thiết bị phần cứng OnMilk"
                className="w-full h-auto rounded-lg shadow-lg"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Key Metrics */}
      <section className="border-b border-border bg-secondary/50">
        <div className="container py-12">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {keyMetrics.map((metric: any, idx: number) => (
              <div key={idx} className="text-center">
                <p className="font-poppins font-bold text-3xl lg:text-4xl text-primary mb-2">
                  {metric.value}
                </p>
                <p className="font-sans text-sm text-gray-600">
                  {metric.label}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Highlighted Features */}
      <section className="border-b border-border">
        <div className="container py-12 lg:py-16">
          <h2 className="font-poppins font-bold text-3xl text-foreground mb-12 text-center">
            Tính Năng Nổi Bật
          </h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {highlightedFeatures.map((feature: any, idx: number) => (
              <div
                key={idx}
                className="p-6 border border-border rounded-lg hover:shadow-md transition-shadow"
              >
                <div className="flex items-start gap-4">
                  <div className="flex-shrink-0 text-primary">
                    {iconMap[feature.icon]}
                  </div>
                  <div className="flex-1 min-w-0">
                    <h3 className="font-poppins font-semibold text-foreground mb-2">
                      {feature.title}
                    </h3>
                    <p className="font-sans text-sm text-gray-600">
                      {feature.description}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Benefits */}
      <section className="border-b border-border bg-secondary/50">
        <div className="container py-12 lg:py-16">
          <h2 className="font-poppins font-bold text-3xl text-foreground mb-12 text-center">
            Lợi Ích Vượt Trội
          </h2>
          <div className="grid md:grid-cols-2 gap-8">
            {benefits.map((benefit: any, idx: number) => (
              <div key={idx} className="flex gap-4">
                <div className="flex-shrink-0 mt-1">
                  <div className="flex items-center justify-center h-6 w-6 rounded-full bg-accent text-white">
                    <svg
                      className="h-4 w-4"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M5 13l4 4L19 7"
                      />
                    </svg>
                  </div>
                </div>
                <div className="flex-1 min-w-0">
                  <h3 className="font-poppins font-semibold text-foreground mb-2">
                    {benefit.title}
                  </h3>
                  <p className="font-sans text-sm text-gray-600">
                    {benefit.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
