export default function HeroSection() {
  return (
    <section className="pt-16 min-h-screen flex flex-col bg-gray-950 relative overflow-hidden">
      {/* Subtle grid */}
      <div className="absolute inset-0 opacity-[0.04]" style={{ backgroundImage: "linear-gradient(white 1px,transparent 1px),linear-gradient(90deg,white 1px,transparent 1px)", backgroundSize: "80px 80px" }} />

      {/* Blue glow top-right */}
      <div className="absolute -top-40 right-0 w-[700px] h-[700px] bg-blue-600 opacity-[0.08] rounded-full blur-3xl pointer-events-none" />
      {/* Subtle green glow bottom-left */}
      <div className="absolute bottom-0 -left-40 w-[500px] h-[500px] bg-emerald-500 opacity-[0.05] rounded-full blur-3xl pointer-events-none" />

      {/* Main */}
      <div className="flex-1 flex items-center">
        <div className="max-w-7xl mx-auto px-6 py-24 w-full">
          <div className="max-w-4xl">

            {/* Eyebrow */}
            <div className="flex items-center gap-3 mb-8">
              <div className="flex items-center gap-1.5 bg-blue-600/15 border border-blue-500/20 text-blue-400 text-xs px-3 py-1.5 rounded-full font-medium">
                <span className="w-1.5 h-1.5 rounded-full bg-blue-400 animate-pulse" />
                ดำเนินกิจการมากว่า 14 ปี
              </div>
              <div className="flex items-center gap-1.5 bg-emerald-600/15 border border-emerald-500/20 text-emerald-400 text-xs px-3 py-1.5 rounded-full font-medium">
                ENERGY SAVING · Low Maintenance Cost
              </div>
            </div>

            {/* Headline */}
            <h1 className="text-5xl md:text-7xl font-bold text-white leading-[1.05] tracking-tight mb-6">
              ระบบไฟฟ้าส่องสว่าง
              <span className="block text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-blue-300 to-emerald-400">
                LED ครบวงจร
              </span>
            </h1>

            <p className="text-gray-400 text-lg md:text-xl leading-relaxed mb-10 max-w-2xl">
              จำหน่ายและติดตั้งระบบไฟฟ้าส่องสว่าง LED คุณภาพสูง พร้อมระบบพลังงานทดแทน
              ให้บริการทั้งในประเทศไทยและภูมิภาคอาเซียน โดยทีมวิศวกรมืออาชีพ
            </p>

            <div className="flex flex-wrap gap-4 mb-16">
              <a href="#contact" className="bg-blue-600 hover:bg-blue-500 text-white px-7 py-3.5 rounded-lg font-semibold text-sm transition-colors shadow-lg shadow-blue-900/30">
                ขอใบเสนอราคาฟรี
              </a>
              <a href="#services" className="flex items-center gap-2 border border-gray-700 hover:border-gray-500 text-gray-300 hover:text-white px-7 py-3.5 rounded-lg font-semibold text-sm transition-colors">
                ดูบริการของเรา
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
                </svg>
              </a>
            </div>

            {/* Trusted by */}
            <div>
              <p className="text-gray-600 text-xs uppercase tracking-widest font-medium mb-4">ได้รับความไว้วางใจจาก</p>
              <div className="flex flex-wrap items-center gap-6">
                {["SCG Group", "DENSO", "NISSAN", "Modernform", "ICHITAN", "โรงพยาบาลพระรามเก้า"].map((brand) => (
                  <span key={brand} className="text-gray-500 text-sm font-semibold hover:text-gray-300 transition-colors cursor-default">
                    {brand}
                  </span>
                ))}
                <span className="text-gray-600 text-sm">และอีกกว่า 10+ องค์กร</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Stats bottom bar */}
      <div className="border-t border-gray-800 bg-gray-900/60 backdrop-blur">
        <div className="max-w-7xl mx-auto px-6 py-5 grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
          {[
            { value: "14+", label: "ปีประสบการณ์" },
            { value: "25+", label: "แบรนด์สินค้าชั้นนำ" },
            { value: "17+", label: "องค์กรลูกค้าอ้างอิง" },
            { value: "ASEAN", label: "ขยายสู่ภูมิภาค" },
          ].map((s) => (
            <div key={s.label}>
              <p className="text-2xl font-bold text-white">{s.value}</p>
              <p className="text-xs text-gray-500 mt-0.5">{s.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
