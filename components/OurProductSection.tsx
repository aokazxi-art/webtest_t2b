export default function OurProductSection() {
  const brands = [
    "STANLEY","THORN LIGHTING","TOSHIBA","PHILIPS","SYLVANIA",
    "LAMPTAN LED","RACER","PANASONIC","LeKise","OSRAM",
    "Schneider Electric","BTicino","SIEMENS","RichLED","BEC LED",
    "MITSUBISHI","EVE Lighting","L&E","ABB","SUNNY","ELECTRIC DYNO",
  ];

  const categories = [
    { icon: "💡", title: "โคมไฟ LED", desc: "ทุกประเภทการใช้งาน ทั้งภายในและภายนอกอาคาร", items: ["Street Light", "High Bay", "High Mast", "Flood Light", "Tube Light"] },
    { icon: "☀️", title: "พลังงานทดแทน", desc: "ระบบโซลาร์เซลล์และพลังงานสะอาด", items: ["Solar Street Light", "Solar Cell System", "Smart IoT", "Energy Saving"] },
    { icon: "⚡", title: "อุปกรณ์ไฟฟ้า", desc: "อุปกรณ์ไฟฟ้าและอะไหล่อิเล็กทรอนิกส์คุณภาพสูง", items: ["Circuit Breaker", "Switchboard", "Cable & Wire", "Electronic Parts"] },
  ];

  return (
    <section id="products" className="py-28 bg-white">
      <div className="max-w-7xl mx-auto px-6">

        {/* Label */}
        <div className="flex items-center gap-3 mb-6">
          <div className="w-1 h-6 bg-blue-600 rounded-full" />
          <p className="text-blue-700 font-semibold text-sm tracking-wide uppercase">Our Products</p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 items-end mb-16">
          <div>
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 tracking-tight leading-tight">
              สินค้าของเรา<br />
              <span className="text-blue-700">25+ แบรนด์ชั้นนำ</span>
            </h2>
          </div>
          <p className="text-gray-500 text-lg leading-relaxed">
            จำหน่ายผลิตภัณฑ์ภายใต้แบรนด์ชั้นนำระดับโลกกว่า 25 แบรนด์
            ครอบคลุมทุกความต้องการด้านระบบไฟฟ้าส่องสว่างและพลังงานทดแทน
          </p>
        </div>

        {/* Categories */}
        <div className="grid md:grid-cols-3 gap-6 mb-16">
          {categories.map((cat) => (
            <div key={cat.title} className="border border-gray-200 rounded-2xl p-7 hover:border-blue-200 hover:shadow-md transition-all group">
              <p className="text-3xl mb-4">{cat.icon}</p>
              <h3 className="font-bold text-gray-900 text-lg mb-1">{cat.title}</h3>
              <p className="text-gray-400 text-sm mb-5">{cat.desc}</p>
              <ul className="space-y-1.5">
                {cat.items.map((item) => (
                  <li key={item} className="flex items-center gap-2 text-sm text-gray-600">
                    <svg className="w-3.5 h-3.5 text-blue-500 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}><path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" /></svg>
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Brand wall */}
        <div className="bg-gray-50 border border-gray-100 rounded-2xl p-8">
          <p className="text-gray-500 text-xs uppercase tracking-widest font-medium mb-6 text-center">แบรนด์สินค้าที่จำหน่าย</p>
          <div className="flex flex-wrap justify-center gap-2.5">
            {brands.map((brand) => (
              <span key={brand} className="bg-white border border-gray-200 text-gray-600 text-xs font-semibold px-4 py-2 rounded-full hover:border-blue-300 hover:text-blue-700 transition-colors">
                {brand}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
