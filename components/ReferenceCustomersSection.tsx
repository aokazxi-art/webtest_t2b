export default function ReferenceCustomersSection() {
  const customers = [
    "SCG Siam Cement Group","SCGP","SCGC","SCG Ceramics",
    "SOSUCO","SCG HOME Solution","กองทัพอากาศไทย","THAPP LINE",
    "ICHITAN","Shin-Etsu Silicone","ALOZ (Nittsu Shoji)",
    "โรงพยาบาลพระรามเก้า","บุญถาวร","COBRA International",
    "Modernform","NISSAN","DENSO",
  ];

  const certifications = ["TIS 1955-2551","SGS Certified","Green Label","IP67","UL Certified","CE Mark"];

  return (
    <section id="customers" className="py-28 bg-white">
      <div className="max-w-7xl mx-auto px-6">

        <div className="flex items-center gap-3 mb-6">
          <div className="w-1 h-6 bg-blue-600 rounded-full" />
          <p className="text-blue-700 font-semibold text-sm tracking-wide uppercase">Reference Customers</p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 items-end mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 tracking-tight leading-tight">
            ลูกค้าอ้างอิง<br />
            <span className="text-blue-700">องค์กรชั้นนำ</span><br />ไว้วางใจเรา
          </h2>
          <p className="text-gray-500 text-lg leading-relaxed">
            ได้รับความไว้วางใจจากองค์กรชั้นนำทั้งในและต่างประเทศ
            ตั้งแต่กลุ่ม SCG, ภาครัฐ ไปจนถึงบริษัทระดับนานาชาติ
          </p>
        </div>

        {/* Customer grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-3 mb-12">
          {customers.map((c) => (
            <div key={c} className="border border-gray-200 rounded-xl px-4 py-3.5 text-center text-sm font-semibold text-gray-700 hover:border-blue-300 hover:text-blue-700 hover:shadow-sm transition-all cursor-default">
              {c}
            </div>
          ))}
        </div>

        {/* International + Certifications */}
        <div className="grid md:grid-cols-2 gap-6">
          {/* International */}
          <div className="bg-gray-950 text-white rounded-2xl p-8">
            <p className="text-blue-400 text-xs uppercase tracking-widest font-semibold mb-5">Presentation International</p>
            <div className="space-y-5">
              {[
                { flag: "🇱🇦", country: "ลาว", client: "Khammouane Cement Co., Ltd.", desc: "ติดตั้งระบบไฟฟ้าส่องสว่างในโรงงานปูนซีเมนต์" },
                { flag: "🇰🇭", country: "กัมพูชา", client: "Kampot Cement Co., Ltd.", desc: "ระบบแสงสว่างอุตสาหกรรมและโครงสร้างพื้นฐาน" },
              ].map((p) => (
                <div key={p.client} className="border-b border-white/10 pb-5 last:border-0 last:pb-0">
                  <p className="text-lg mb-1">{p.flag} <span className="text-gray-400 text-sm">{p.country}</span></p>
                  <p className="font-semibold text-white text-sm mb-1">{p.client}</p>
                  <p className="text-gray-500 text-xs">{p.desc}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Certifications */}
          <div className="bg-gray-50 border border-gray-200 rounded-2xl p-8">
            <p className="text-gray-500 text-xs uppercase tracking-widest font-semibold mb-5">มาตรฐานที่ได้รับ</p>
            <div className="grid grid-cols-2 gap-3">
              {certifications.map((cert) => (
                <div key={cert} className="flex items-center gap-3 bg-white border border-gray-200 rounded-xl px-4 py-3">
                  <div className="w-7 h-7 rounded-full bg-blue-100 flex items-center justify-center shrink-0">
                    <svg className="w-3.5 h-3.5 text-blue-700" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}><path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" /></svg>
                  </div>
                  <span className="text-sm font-medium text-gray-700">{cert}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
