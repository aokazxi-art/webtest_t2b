export default function ServiceWorkSection() {
  return (
    <section id="services" className="py-28 bg-gray-50">
      <div className="max-w-7xl mx-auto px-6">

        <div className="flex items-center gap-3 mb-6">
          <div className="w-1 h-6 bg-blue-600 rounded-full" />
          <p className="text-blue-700 font-semibold text-sm tracking-wide uppercase">Service Work</p>
        </div>

        <div className="grid lg:grid-cols-2 gap-16 items-start mb-16">
          <div>
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 tracking-tight leading-tight mb-6">
              บริการ<br />ครบวงจร<br />
              <span className="text-blue-700">โดยทีมวิศวกร</span>
            </h2>
            <p className="text-gray-500 leading-relaxed">
              บริษัท ทีทูบี อินเตอร์เทรด จำกัด มุ่งเน้นสร้างความพึงพอใจให้กับลูกค้ามากที่สุด
              ด้วยความพร้อมด้านเครื่องมือ บุคลากร ความรู้ และประสบการณ์ ทีมงานผ่านการอบรม
              ตามที่กฎหมายกำหนด ทำงานตรงต่อเวลา ได้มาตรฐาน และปลอดภัย
            </p>
          </div>

          {/* 3 step cards */}
          <div className="space-y-4">
            {[
              { num: "01", title: "สำรวจหน้างาน", desc: "ทีมวิศวกรลงพื้นที่จริง เพื่อประเมินและวางแผนการติดตั้ง" },
              { num: "02", title: "คำนวณจุดคุ้มทุน", desc: "เปรียบเทียบความคุ้มค่าของผลิตภัณฑ์และประเมินตาม TOR" },
              { num: "03", title: "คำนวณค่าความสว่าง", desc: "ให้ค่าแสงที่ได้มาตรฐาน พร้อมคำแนะนำการเลือกสินค้า" },
            ].map((step) => (
              <div key={step.num} className="flex items-start gap-5 bg-white border border-gray-200 rounded-xl p-5 hover:border-blue-200 hover:shadow-sm transition-all">
                <span className="text-3xl font-bold text-blue-100 font-mono shrink-0 w-12">{step.num}</span>
                <div>
                  <h3 className="font-semibold text-gray-900 mb-1">{step.title}</h3>
                  <p className="text-gray-500 text-sm leading-relaxed">{step.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Other services - full width */}
        <div className="bg-white border border-gray-200 rounded-2xl p-8">
          <div className="flex items-center gap-3 mb-8">
            <div className="w-1 h-5 bg-emerald-500 rounded-full" />
            <p className="font-semibold text-gray-900">Other Service — บริการเพิ่มเติม</p>
          </div>
          <div className="grid md:grid-cols-3 gap-6">
            {[
              {
                icon: <svg className="w-6 h-6 text-blue-600" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}><path strokeLinecap="round" strokeLinejoin="round" d="M9 7h6m0 10v-3m-3 3h.01M9 17h.01M9 11h.01M12 11h.01M15 11h.01M4 19h16a2 2 0 002-2V7a2 2 0 00-2-2H4a2 2 0 00-2 2v10a2 2 0 002 2z" /></svg>,
                title: "บริการคำนวณค่าความสว่าง",
                desc: "ออกแบบด้วยซอฟต์แวร์มาตรฐาน ให้ค่าแสงถูกต้องตามข้อกำหนด",
              },
              {
                icon: <svg className="w-6 h-6 text-yellow-500" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}><path strokeLinecap="round" strokeLinejoin="round" d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" /></svg>,
                title: "วัดค่าความเข้มแสงก่อนติดตั้ง",
                desc: "บันทึกและเปรียบเทียบค่าความเข้มแสงก่อน-หลังการติดตั้ง",
              },
              {
                icon: <svg className="w-6 h-6 text-emerald-600" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}><path strokeLinecap="round" strokeLinejoin="round" d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" /></svg>,
                title: "คำนวณจุดคุ้มทุนเปรียบเทียบ Spec",
                desc: "วิเคราะห์ ROI และแสดงระยะเวลาคืนทุนในรูปแบบที่เข้าใจง่าย",
              },
            ].map((s) => (
              <div key={s.title} className="flex gap-4">
                <div className="shrink-0 mt-0.5">{s.icon}</div>
                <div>
                  <h4 className="font-semibold text-gray-900 text-sm mb-1.5">{s.title}</h4>
                  <p className="text-gray-500 text-sm leading-relaxed">{s.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
