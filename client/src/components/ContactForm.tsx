import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { Mail, Phone, User } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";

/**
 * Contact Form Component
 * Cho phép khách hàng yêu cầu demo hoặc tư vấn
 */
export default function ContactForm() {
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    phone: "",
    requestType: "demo",
    message: "",
  });

  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSelectChange = (value: string) => {
    setFormData((prev) => ({
      ...prev,
      requestType: value,
    }));
  };

  const validateForm = () => {
    if (!formData.fullName.trim()) {
      toast.error("Vui lòng nhập họ tên");
      return false;
    }
    if (!formData.email.trim()) {
      toast.error("Vui lòng nhập email");
      return false;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      toast.error("Email không hợp lệ");
      return false;
    }
    if (!formData.phone.trim()) {
      toast.error("Vui lòng nhập số điện thoại");
      return false;
    }
    if (!formData.message.trim()) {
      toast.error("Vui lòng nhập nội dung tin nhắn");
      return false;
    }
    return true;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!validateForm()) {
      return;
    }

    setIsSubmitting(true);

    // Simulate form submission
    try {
      // In a real application, you would send this to a backend API
      // For now, we'll just simulate a delay and show a success message
      await new Promise((resolve) => setTimeout(resolve, 1500));

      console.log("Form submitted:", formData);

      toast.success("Cảm ơn bạn! Chúng tôi sẽ liên hệ sớm nhất.");

      // Reset form
      setFormData({
        fullName: "",
        email: "",
        phone: "",
        requestType: "demo",
        message: "",
      });
    } catch (error) {
      toast.error("Có lỗi xảy ra. Vui lòng thử lại.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="bg-background">
      <div className="container py-12 lg:py-16">
        <div className="max-w-2xl mx-auto">
          <div className="mb-8">
            <h2 className="font-poppins font-bold text-3xl text-foreground mb-3">
              Yêu Cầu Demo Hoặc Tư Vấn
            </h2>
            <p className="font-sans text-gray-600">
              Hãy để lại thông tin của bạn, đội ngũ OnIoT sẽ liên hệ trong vòng 24 giờ để tư vấn giải pháp phù hợp nhất.
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Full Name */}
            <div>
              <Label htmlFor="fullName" className="font-poppins font-semibold text-foreground mb-2 block">
                Họ Tên <span className="text-red-500">*</span>
              </Label>
              <div className="relative">
                <User
                  size={18}
                  className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
                />
                <Input
                  id="fullName"
                  name="fullName"
                  type="text"
                  placeholder="Nhập họ tên của bạn"
                  value={formData.fullName}
                  onChange={handleChange}
                  className="pl-10"
                  disabled={isSubmitting}
                />
              </div>
            </div>

            {/* Email */}
            <div>
              <Label htmlFor="email" className="font-poppins font-semibold text-foreground mb-2 block">
                Email <span className="text-red-500">*</span>
              </Label>
              <div className="relative">
                <Mail
                  size={18}
                  className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
                />
                <Input
                  id="email"
                  name="email"
                  type="email"
                  placeholder="your.email@company.com"
                  value={formData.email}
                  onChange={handleChange}
                  className="pl-10"
                  disabled={isSubmitting}
                />
              </div>
            </div>

            {/* Phone */}
            <div>
              <Label htmlFor="phone" className="font-poppins font-semibold text-foreground mb-2 block">
                Số Điện Thoại <span className="text-red-500">*</span>
              </Label>
              <div className="relative">
                <Phone
                  size={18}
                  className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
                />
                <Input
                  id="phone"
                  name="phone"
                  type="tel"
                  placeholder="+84 (0) 123 456 789"
                  value={formData.phone}
                  onChange={handleChange}
                  className="pl-10"
                  disabled={isSubmitting}
                />
              </div>
            </div>

            {/* Request Type */}
            <div>
              <Label htmlFor="requestType" className="font-poppins font-semibold text-foreground mb-2 block">
                Loại Yêu Cầu <span className="text-red-500">*</span>
              </Label>
              <Select
                value={formData.requestType}
                onValueChange={handleSelectChange}
                disabled={isSubmitting}
              >
                <SelectTrigger id="requestType">
                  <SelectValue placeholder="Chọn loại yêu cầu" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="demo">Yêu Cầu Bản Demo</SelectItem>
                  <SelectItem value="consultation">Tư Vấn Giải Pháp</SelectItem>
                  <SelectItem value="pricing">Hỏi Về Giá Cả</SelectItem>
                  <SelectItem value="technical">Hỗ Trợ Kỹ Thuật</SelectItem>
                  <SelectItem value="other">Khác</SelectItem>
                </SelectContent>
              </Select>
            </div>

            {/* Message */}
            <div>
              <Label htmlFor="message" className="font-poppins font-semibold text-foreground mb-2 block">
                Nội Dung Tin Nhắn <span className="text-red-500">*</span>
              </Label>
              <Textarea
                id="message"
                name="message"
                placeholder="Mô tả chi tiết nhu cầu của bạn..."
                value={formData.message}
                onChange={handleChange}
                rows={5}
                className="resize-none"
                disabled={isSubmitting}
              />
              <p className="font-sans text-xs text-gray-500 mt-2">
                {formData.message.length}/500 ký tự
              </p>
            </div>

            {/* Submit Button */}
            <Button
              type="submit"
              disabled={isSubmitting}
              className="w-full bg-primary hover:bg-primary/90 text-white font-poppins font-semibold py-3 rounded-lg transition-all"
            >
              {isSubmitting ? (
                <span className="flex items-center gap-2">
                  <span className="inline-block animate-spin rounded-full h-4 w-4 border-b-2 border-white"></span>
                  Đang gửi...
                </span>
              ) : (
                "Gửi Yêu Cầu"
              )}
            </Button>

            {/* Privacy Note */}
            <p className="font-sans text-xs text-gray-500 text-center">
              Chúng tôi sẽ bảo mật thông tin của bạn theo chính sách riêng tư.
            </p>
          </form>
        </div>
      </div>
    </div>
  );
}
