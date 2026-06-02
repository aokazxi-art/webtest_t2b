import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import AboutSection from "@/components/AboutSection";
import VisionMissionSection from "@/components/VisionMissionSection";
import OurProductSection from "@/components/OurProductSection";
import ServiceWorkSection from "@/components/ServiceWorkSection";
import ReferenceCustomersSection from "@/components/ReferenceCustomersSection";
import ContactSection from "@/components/ContactSection";

export const metadata: Metadata = {
  title: "ทีทูบี อินเตอร์เทรด จำกัด | T2B Intertrade Co., Ltd.",
  description:
    "ผู้นำด้านระบบไฟฟ้าส่องสว่าง LED ครบวงจร จำหน่ายและติดตั้งอุปกรณ์ไฟฟ้า พลังงานทดแทน ทั้งในประเทศไทยและอาเซียน ประสบการณ์กว่า 14 ปี",
};

export default function HomePage() {
  return (
    <main className="min-h-screen bg-white">
      <Navbar />
      <HeroSection />
      <AboutSection />
      <VisionMissionSection />
      <OurProductSection />
      <ServiceWorkSection />
      <ReferenceCustomersSection />
      <ContactSection />
    </main>
  );
}
