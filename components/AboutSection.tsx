export default function AboutSection() {
  return (
    <section id="about" className="py-28 bg-white">
      <div className="max-w-7xl mx-auto px-6">

        {/* Top label */}
        <div className="flex items-center gap-3 mb-6">
          <div className="w-1 h-6 bg-blue-600 rounded-full" />
          <p className="text-blue-700 font-semibold text-sm tracking-wide uppercase">About Us</p>
        </div>

        {/* 2-col layout */}
        <div className="grid lg:grid-cols-2 gap-16 items-start mb-20">
          <div>
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 leading-tight mb-6 tracking-tight">
              ผู้นำด้านระบบ<br />ไฟฟ้าส่องสว่าง LED<br />
              <span className="text-blue-700">ครบวงจร</span>
            </h2>
            <p className="text-gray-500 text-lg leading-relaxed mb-5">
              บริษัท ทีทูบี อินเตอร์เทรด จำกัด ก่อตั้งเมื่อวันที่ 21 มีนาคม พ.ศ. 2554
              มุ่งเน้นการจำหน่ายและติดตั้งระบบไฟฟ้าส่องสว่าง LED ทั้งภายในและภายนอกอาคาร
              ทั้งในประเทศไทยและภูมิภาคอาเซียน
            </p>
            <p className="text-gray-500 leading-relaxed mb-8">
              ผลิตภัณฑ์ของบริษัทมีความหลากหลายและครบครัน รองรับทุกกลุ่มลูกค้า ตั้งแต่
              บ้านอยู่อาศัย อาคารสำนักงาน โรงงานอุตสาหกรรม คลังสินค้า สนามกีฬา
              ถนนสาธารณะ จนถึงสนามบิน นอกจากนี้ยังพัฒนาระบบ LED ที่ใช้ร่วมกับโซล่าเซลล์
              เพื่อมุ่งสู่พลังงานสะอาดและลดภาวะโลกร้อน
            </p>
            <a href="#contact" className="inline-flex items-center gap-2 bg-blue-700 hover:bg-blue-600 text-white px-6 py-3 rounded-lg font-semibold text-sm transition-colors">
              ติดต่อเรา
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" /></svg>
            </a>
          </div>

          {/* Info card */}
          <div className="bg-gray-50 border border-gray-200 rounded-2xl p-8">
            <p className="font-semibold text-gray-900 mb-6">ข้อมูลบริษัท</p>
            <dl className="space-y-5">
              {[
                { label: "ชื่อบริษัท", value: "บริษัท ทีทูบี อินเตอร์เทรด จำกัด" },
                { label: "เลขทะเบียน", value: "0135554004406" },
                { label: "วันที่จดทะเบียน", value: "21 มีนาคม พ.ศ. 2554" },
                { label: "ทุนจดทะเบียน", value: "5,000,000 บาท" },
                { label: "ที่ตั้ง", value: "55/39 คาซ่าซิตี้ หมู่ 11 ซอย 6 ตำบลบึงคำพร้อย อำเภอลำลูกกา ปทุมธานี 12150" },
                { label: "สถานะ", value: "ยังดำเนินกิจการอยู่" },
              ].map(({ label, value }) => (
                <div key={label} className="flex gap-4 pb-5 border-b border-gray-100 last:border-0 last:pb-0">
                  <dt className="text-gray-400 text-sm w-32 shrink-0 pt-0.5">{label}</dt>
                  <dd className="text-gray-800 text-sm font-medium leading-relaxed">{value}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>

        {/* 3 intro cards */}
        <div className="grid md:grid-cols-3 gap-6">
          {[
            {
              icon: <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}><path strokeLinecap="round" strokeLinejoin="round" d="M13 10V3L4 14h7v7l9-11h-7z" /></svg>,
              color: "bg-blue-600",
              title: "ลักษณะธุรกิจ",
              desc: "ตัวแทนจำหน่ายและติดตั้งระบบไฟฟ้าส่องสว่าง LED ครบวงจร ให้บริการทั้งในไทยและอาเซียน",
            },
            {
              icon: <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}><path strokeLinecap="round" strokeLinejoin="round" d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" /></svg>,
              color: "bg-emerald-600",
              title: "นวัตกรรมและการพัฒนา",
              desc: "พัฒนา LED ที่มีระบบ SMART IoT รองรับทั้งภาคธุรกิจและภาครัฐ มุ่งสู่การเป็นผู้นำในภูมิภาค",
            },
            {
              icon: <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}><path strokeLinecap="round" strokeLinejoin="round" d="M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 104 0 2 2 0 012-2h1.064" /></svg>,
              color: "bg-violet-600",
              title: "ความยั่งยืน",
              desc: "ผลิตภัณฑ์เป็นมิตรต่อสิ่งแวดล้อม สนับสนุนพลังงานสะอาด โซลาร์เซลล์ และลดก๊าซเรือนกระจก",
            },
          ].map((card) => (
            <div key={card.title} className="border border-gray-200 rounded-xl p-6 hover:border-blue-200 hover:shadow-sm transition-all">
              <div className={`w-10 h-10 ${card.color} rounded-lg flex items-center justify-center text-white mb-4`}>
                {card.icon}
              </div>
              <h3 className="font-semibold text-gray-900 mb-2">{card.title}</h3>
              <p className="text-gray-500 text-sm leading-relaxed">{card.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
