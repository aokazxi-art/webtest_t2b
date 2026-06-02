export default function ContactSection() {
  return (
    <>
      <section id="contact" className="py-28 bg-gray-950 text-white relative overflow-hidden">
        <div className="absolute inset-0 opacity-[0.03]" style={{ backgroundImage: "linear-gradient(white 1px,transparent 1px),linear-gradient(90deg,white 1px,transparent 1px)", backgroundSize: "60px 60px" }} />
        <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] bg-blue-600 opacity-[0.07] rounded-full blur-3xl pointer-events-none" />

        <div className="max-w-7xl mx-auto px-6 relative z-10">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-1 h-6 bg-blue-500 rounded-full" />
            <p className="text-blue-400 font-semibold text-sm tracking-wide uppercase">ติดต่อเรา</p>
          </div>

          <div className="grid lg:grid-cols-2 gap-16 items-start">
            <div>
              <h2 className="text-4xl md:text-5xl font-bold leading-tight tracking-tight mb-6">
                พร้อมให้บริการ<br />
                <span className="text-blue-400">ทุกความต้องการ</span>
              </h2>
              <p className="text-gray-400 text-lg leading-relaxed mb-10">
                สอบถามสินค้า ขอใบเสนอราคา หรือปรึกษาด้านการออกแบบระบบแสงสว่าง
                ทีมวิศวกรของเราพร้อมให้บริการ
              </p>

              <div className="space-y-4">
                <a href="tel:021528895" className="flex items-center gap-4 group">
                  <div className="w-12 h-12 rounded-xl bg-white/10 border border-white/10 flex items-center justify-center group-hover:bg-blue-600 group-hover:border-blue-500 transition-all">
                    <svg className="w-5 h-5 text-gray-300" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" /></svg>
                  </div>
                  <div>
                    <p className="text-gray-500 text-xs mb-0.5">โทรศัพท์</p>
                    <p className="text-white font-bold text-lg">02 – 152 8895</p>
                  </div>
                </a>

                <a href="mailto:engineer@t2b.co.th" className="flex items-center gap-4 group">
                  <div className="w-12 h-12 rounded-xl bg-white/10 border border-white/10 flex items-center justify-center group-hover:bg-blue-600 group-hover:border-blue-500 transition-all">
                    <svg className="w-5 h-5 text-gray-300" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" /></svg>
                  </div>
                  <div>
                    <p className="text-gray-500 text-xs mb-0.5">อีเมล</p>
                    <p className="text-white font-bold">engineer@t2b.co.th</p>
                  </div>
                </a>

                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-xl bg-white/10 border border-white/10 flex items-center justify-center shrink-0">
                    <svg className="w-5 h-5 text-gray-300" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" /><path strokeLinecap="round" strokeLinejoin="round" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" /></svg>
                  </div>
                  <div>
                    <p className="text-gray-500 text-xs mb-0.5">ที่อยู่</p>
                    <p className="text-white font-medium leading-relaxed">
                      55/39 คาซ่าซิตี้ หมู่ 11 ซอย 6<br />
                      ตำบลบึงคำพร้อย อำเภอลำลูกกา<br />
                      ปทุมธานี 12150
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* CTA card */}
            <div className="bg-white/5 border border-white/10 rounded-2xl p-8">
              <h3 className="font-bold text-white text-xl mb-2">ขอใบเสนอราคาฟรี</h3>
              <p className="text-gray-400 text-sm leading-relaxed mb-6">
                ทีมวิศวกรพร้อมสำรวจหน้างาน คำนวณค่าแสง และจัดทำใบเสนอราคา
                ให้คุณโดยไม่มีค่าใช้จ่าย
              </p>
              <ul className="space-y-3 mb-8">
                {["สำรวจหน้างานฟรี", "คำนวณค่าแสงสว่างมาตรฐาน", "วิเคราะห์จุดคุ้มทุน", "ให้คำปรึกษาโดยวิศวกร"].map((item) => (
                  <li key={item} className="flex items-center gap-3 text-sm text-gray-300">
                    <svg className="w-4 h-4 text-blue-400 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}><path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" /></svg>
                    {item}
                  </li>
                ))}
              </ul>
              <a href="tel:021528895" className="block w-full bg-blue-600 hover:bg-blue-500 text-white text-center font-bold py-3.5 rounded-xl transition-colors">
                โทร 02-152 8895
              </a>
              <a href="mailto:engineer@t2b.co.th" className="block w-full border border-white/20 hover:border-white/40 text-gray-300 hover:text-white text-center font-medium py-3 rounded-xl transition-colors mt-3 text-sm">
                ส่งอีเมลหาเรา
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-black text-gray-600 border-t border-gray-900">
        <div className="max-w-7xl mx-auto px-6 py-10">
          <div className="grid md:grid-cols-4 gap-8 mb-10">
            <div className="md:col-span-2">
              <div className="flex items-center gap-2.5 mb-4">
                <div className="w-8 h-8 rounded-lg bg-blue-700 flex items-center justify-center">
                  <span className="text-white font-bold text-xs">T2B</span>
                </div>
                <span className="text-white font-bold text-sm">T2B Intertrade Co., Ltd.</span>
              </div>
              <p className="text-xs leading-relaxed mb-4">
                ผู้นำด้านระบบไฟฟ้าส่องสว่าง LED ครบวงจร<br />
                พลังงานทดแทน และบริการติดตั้งในประเทศไทยและอาเซียน
              </p>
              <p className="text-xs text-gray-700">เลขทะเบียน 0135554004406 · ทุน 5,000,000 บาท</p>
            </div>
            <div>
              <p className="text-white text-xs font-semibold mb-3 uppercase tracking-wider">สินค้าและบริการ</p>
              <ul className="space-y-2 text-xs">
                {["โคมไฟ LED", "พลังงานทดแทน", "อุปกรณ์ไฟฟ้า", "บริการติดตั้ง", "Other Service"].map((item) => (
                  <li key={item}><a href="#" className="hover:text-gray-300 transition-colors">{item}</a></li>
                ))}
              </ul>
            </div>
            <div>
              <p className="text-white text-xs font-semibold mb-3 uppercase tracking-wider">ติดต่อ</p>
              <ul className="space-y-2 text-xs">
                <li><a href="tel:021528895" className="hover:text-gray-300">📞 02 – 152 8895</a></li>
                <li><a href="mailto:engineer@t2b.co.th" className="hover:text-gray-300">✉️ engineer@t2b.co.th</a></li>
                <li className="leading-relaxed">📍 55/39 คาซ่าซิตี้ หมู่ 11 ซอย 6<br />ปทุมธานี 12150</li>
              </ul>
            </div>
          </div>
          <div className="border-t border-gray-900 pt-6 flex flex-col md:flex-row justify-between items-center gap-3 text-xs text-gray-700">
            <p>© {new Date().getFullYear()} บริษัท ทีทูบี อินเตอร์เทรด จำกัด · สงวนลิขสิทธิ์</p>
            <p>จดทะเบียน 21 มีนาคม 2554</p>
          </div>
        </div>
      </footer>
    </>
  );
}
