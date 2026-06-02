"use client";

import { useState, useEffect, useRef } from "react";

const menuData = [
  {
    label: "สินค้า",
    sections: [
      {
        title: "ไฟฟ้าส่องสว่าง LED",
        desc: "โคมไฟ LED คุณภาพสูงทุกประเภท",
        items: ["โคมไฟถนน (Street Light)", "โคมไฟ High Bay", "โคมไฟ High Mast", "โคมไฟท่อ (Tube)", "โคมไฟ Flood Light"],
      },
      {
        title: "พลังงานทดแทน",
        desc: "ระบบโซลาร์เซลล์และพลังงานสะอาด",
        items: ["LED Solar Street Light", "Solar Cell System", "Smart IoT Lighting", "Energy Management"],
      },
      {
        title: "อุปกรณ์และอะไหล่",
        desc: "อุปกรณ์ไฟฟ้าและอิเล็กทรอนิกส์",
        items: ["อุปกรณ์ไฟฟ้าทุกชนิด", "Schneider / ABB / Siemens", "Panasonic / Mitsubishi", "อะไหล่อิเล็กทรอนิกส์"],
      },
    ],
  },
  {
    label: "บริการ",
    sections: [
      {
        title: "Service Work",
        desc: "บริการครบวงจรโดยทีมวิศวกร",
        items: ["สำรวจหน้างานฟรี", "คำนวณค่าความสว่าง", "คำนวณจุดคุ้มทุน", "ออกแบบระบบแสงสว่าง"],
      },
      {
        title: "Other Service",
        desc: "บริการเสริมเพิ่มเติม",
        items: ["วัดค่าความเข้มแสง", "เปรียบเทียบ Spec", "บริการหลังการขาย", "บำรุงรักษาระบบ"],
      },
    ],
  },
  {
    label: "เกี่ยวกับเรา",
    sections: [
      {
        title: "บริษัท",
        desc: "ประวัติและข้อมูลบริษัท",
        items: ["ประวัติบริษัท", "วิสัยทัศน์และพันธกิจ", "โครงสร้างธุรกิจ", "เป้าหมายระยะยาว"],
      },
      {
        title: "ผลงาน",
        desc: "ลูกค้าและโครงการอ้างอิง",
        items: ["ลูกค้าอ้างอิง", "Presentation International", "มาตรฐานที่ได้รับ"],
      },
    ],
  },
];

export default function Navbar() {
  const [activeMenu, setActiveMenu] = useState<string | null>(null);
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const timeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const handleMouseEnter = (label: string) => {
    if (timeoutRef.current) clearTimeout(timeoutRef.current);
    setActiveMenu(label);
  };

  const handleMouseLeave = () => {
    timeoutRef.current = setTimeout(() => setActiveMenu(null), 150);
  };

  return (
    <>
      <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-200 ${scrolled ? "bg-white shadow-sm border-b border-gray-200" : "bg-white border-b border-gray-200"}`}>
        <div className="max-w-7xl mx-auto px-6 flex items-center justify-between h-16">

          {/* Logo */}
          <a href="#" className="flex items-center gap-2.5 shrink-0">
            <div className="w-8 h-8 rounded-lg bg-blue-700 flex items-center justify-center">
              <span className="text-white font-bold text-xs tracking-tight">T2B</span>
            </div>
            <span className="font-bold text-gray-900 text-sm hidden sm:block">T2B Intertrade</span>
          </a>

          {/* Desktop Nav */}
          <nav className="hidden lg:flex items-center gap-1">
            {menuData.map((menu) => (
              <div
                key={menu.label}
                className="relative"
                onMouseEnter={() => handleMouseEnter(menu.label)}
                onMouseLeave={handleMouseLeave}
              >
                <button className={`flex items-center gap-1 px-3 py-2 rounded-lg text-sm font-medium transition-colors ${activeMenu === menu.label ? "text-blue-700 bg-blue-50" : "text-gray-700 hover:text-gray-900 hover:bg-gray-50"}`}>
                  {menu.label}
                  <svg className={`w-3.5 h-3.5 transition-transform ${activeMenu === menu.label ? "rotate-180" : ""}`} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
                  </svg>
                </button>

                {/* Mega Menu */}
                {activeMenu === menu.label && (
                  <div
                    className="absolute top-full left-1/2 -translate-x-1/2 mt-1 bg-white border border-gray-200 rounded-xl shadow-xl p-6 z-50"
                    style={{ width: menu.sections.length * 220 + 48 }}
                    onMouseEnter={() => handleMouseEnter(menu.label)}
                    onMouseLeave={handleMouseLeave}
                  >
                    <div className={`grid gap-6`} style={{ gridTemplateColumns: `repeat(${menu.sections.length}, 1fr)` }}>
                      {menu.sections.map((section) => (
                        <div key={section.title}>
                          <p className="font-semibold text-gray-900 text-sm mb-0.5">{section.title}</p>
                          <p className="text-xs text-gray-400 mb-3">{section.desc}</p>
                          <div className="w-full h-px bg-gray-100 mb-3" />
                          <ul className="space-y-1.5">
                            {section.items.map((item) => (
                              <li key={item}>
                                <a href="#" className="text-sm text-gray-600 hover:text-blue-700 transition-colors block py-0.5">
                                  {item}
                                </a>
                              </li>
                            ))}
                          </ul>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            ))}

            <a href="#customers" className="px-3 py-2 rounded-lg text-sm font-medium text-gray-700 hover:text-gray-900 hover:bg-gray-50 transition-colors">
              ลูกค้าอ้างอิง
            </a>
          </nav>

          {/* Right side */}
          <div className="flex items-center gap-3">
            <a href="mailto:engineer@t2b.co.th" className="hidden md:block text-sm text-gray-600 hover:text-gray-900 transition-colors font-medium">
              ติดต่อ
            </a>
            <a href="tel:021528895" className="bg-blue-700 hover:bg-blue-600 text-white text-sm px-4 py-2 rounded-lg font-semibold transition-colors">
              02-152 8895
            </a>
            <button onClick={() => setMobileOpen(!mobileOpen)} className="lg:hidden p-2 text-gray-600 hover:bg-gray-100 rounded-lg">
              <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                {mobileOpen ? <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" /> : <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h16" />}
              </svg>
            </button>
          </div>
        </div>

        {/* Mobile menu */}
        {mobileOpen && (
          <div className="lg:hidden border-t border-gray-100 bg-white px-6 py-4 space-y-1">
            {menuData.map((menu) => (
              <div key={menu.label}>
                <p className="text-xs font-semibold text-gray-400 uppercase tracking-wider px-3 pt-3 pb-1">{menu.label}</p>
                {menu.sections.flatMap((s) => s.items).slice(0, 4).map((item) => (
                  <a key={item} href="#" onClick={() => setMobileOpen(false)} className="block px-3 py-2 text-sm text-gray-700 hover:bg-gray-50 rounded-lg">
                    {item}
                  </a>
                ))}
              </div>
            ))}
            <a href="#contact" onClick={() => setMobileOpen(false)} className="block mt-3 text-center bg-blue-700 text-white text-sm px-4 py-2.5 rounded-lg font-semibold">
              ติดต่อเรา — 02-152 8895
            </a>
          </div>
        )}
      </header>
    </>
  );
}
