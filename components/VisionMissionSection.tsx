export default function VisionMissionSection() {
  return (
    <section id="vision" className="py-28 bg-gray-950 text-white relative overflow-hidden">
      {/* subtle grid */}
      <div className="absolute inset-0 opacity-[0.03]" style={{ backgroundImage: "linear-gradient(white 1px,transparent 1px),linear-gradient(90deg,white 1px,transparent 1px)", backgroundSize: "60px 60px" }} />
      <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-blue-600 opacity-[0.06] rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">

        {/* Label */}
        <div className="flex items-center gap-3 mb-6">
          <div className="w-1 h-6 bg-blue-500 rounded-full" />
          <p className="text-blue-400 font-semibold text-sm tracking-wide uppercase">Vision &amp; Mission</p>
        </div>

        <div className="grid lg:grid-cols-2 gap-16 items-start mb-20">
          <div>
            <h2 className="text-4xl md:text-5xl font-bold leading-tight tracking-tight mb-6">
              วิสัยทัศน์<br />พันธกิจ<br />
              <span className="text-blue-400">วัตถุประสงค์</span>
            </h2>
          </div>
          {/* Vision */}
          <div>
            <p className="text-gray-400 text-xs uppercase tracking-widest mb-3">วิสัยทัศน์</p>
            <p className="text-gray-200 text-lg leading-relaxed">
              มุ่งมั่นที่จะเป็นผู้นำด้านการจัดจำหน่ายและให้บริการระบบไฟฟ้าส่องสว่าง LED ที่ครบวงจร
              ทั้งในประเทศไทยและภูมิภาคอาเซียน โดยยกระดับมาตรฐานคุณภาพ ความปลอดภัย
              และนวัตกรรม เพื่อสร้างความพึงพอใจสูงสุดให้กับลูกค้า พร้อมสนับสนุนการใช้พลังงานสะอาด
              และการพัฒนาสิ่งแวดล้อมอย่างยั่งยืน
            </p>
          </div>
        </div>

        {/* Mission + Objective */}
        <div className="grid md:grid-cols-2 gap-8 mb-16">
          <div className="bg-white/5 border border-white/10 rounded-2xl p-8">
            <p className="text-blue-400 text-xs uppercase tracking-widest font-semibold mb-6">พันธกิจ</p>
            <ul className="space-y-4">
              {[
                "พัฒนาสินค้าและบริการคุณภาพสูง",
                "สนับสนุนการใช้พลังงานสะอาด",
                "สร้างความสัมพันธ์ที่ยั่งยืนกับลูกค้า",
                "ส่งเสริมความเชี่ยวชาญของบุคลากร",
                "ยกระดับมาตรฐานการทำงานขององค์กร",
              ].map((item, i) => (
                <li key={i} className="flex items-start gap-3">
                  <span className="w-6 h-6 rounded-full border border-blue-500/40 text-blue-400 text-xs font-bold flex items-center justify-center shrink-0 mt-0.5">{i + 1}</span>
                  <span className="text-gray-300 text-sm leading-relaxed">{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="bg-white/5 border border-white/10 rounded-2xl p-8">
            <p className="text-emerald-400 text-xs uppercase tracking-widest font-semibold mb-6">วัตถุประสงค์</p>
            <ul className="space-y-4">
              {[
                "นำเสนอผลิตภัณฑ์และบริการที่ทันสมัยและยั่งยืน",
                "ส่งเสริมการใช้พลังงานสะอาดและลดต้นทุน",
                "ยกระดับการให้บริการและสร้างความพึงพอใจ",
                "พัฒนาและขยายตลาดในระดับภูมิภาค",
                "ส่งเสริมการอนุรักษ์สิ่งแวดล้อม",
              ].map((item, i) => (
                <li key={i} className="flex items-start gap-3">
                  <span className="w-6 h-6 rounded-full border border-emerald-500/40 text-emerald-400 text-xs font-bold flex items-center justify-center shrink-0 mt-0.5">{i + 1}</span>
                  <span className="text-gray-300 text-sm leading-relaxed">{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Business structure */}
        <div className="border-t border-white/10 pt-16">
          <p className="text-gray-500 text-xs uppercase tracking-widest mb-8">โครงสร้างธุรกิจและเป้าหมายระยะยาว</p>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
            {[
              { title: "จำหน่ายผลิตภัณฑ์ LED", desc: "จำหน่ายสินค้าจากแบรนด์ชั้นนำกว่า 25 แบรนด์ ครอบคลุมทุกประเภทการใช้งาน", icon: "💡" },
              { title: "ติดตั้งและบำรุงรักษา", desc: "บริการติดตั้งครบวงจรโดยทีมวิศวกรผู้เชี่ยวชาญ พร้อมบริการหลังการขาย", icon: "🔧" },
              { title: "ขยายสู่ตลาดอาเซียน", desc: "มุ่งเป็นผู้นำด้านโซลูชั่นไฟฟ้าส่องสว่างในภูมิภาคอาเซียน", icon: "🌏" },
            ].map((item) => (
              <div key={item.title} className="bg-white/5 border border-white/10 rounded-xl p-6 hover:border-blue-500/30 transition-colors">
                <p className="text-2xl mb-3">{item.icon}</p>
                <h3 className="font-semibold text-white mb-2">{item.title}</h3>
                <p className="text-gray-400 text-sm leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
