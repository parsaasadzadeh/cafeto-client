import Image from "next/image";

export default function Hero(){
    return(
        <>
         <section className="relative">
          <div className="bg-[#2a2a2a] rounded-[2rem] md:rounded-[2.5rem] p-6 md:p-8 flex flex-col md:flex-row-reverse items-center justify-between gap-6 hero-shadow relative overflow-visible min-h-[220px]">
            {/* لوگو */}
            <div className="bg-white w-40 h-40 md:w-44 md:h-44 rounded-[1.3rem] flex items-center justify-center border border-gray-200 shrink-0 relative overflow-hidden">
              <Image
                src="/logocafe.png"
                alt="لوگوی کافه تو"
                fill
                sizes="176px"
                className="object-contain p-4"
              />
            </div>

            {/* متن */}
            <div className="text-white flex-1 text-center md:text-right space-y-4">
              <h1 className="text-3xl md:text-4xl font-black">کافه تو</h1>
              <p className="text-2xl md:text-[2rem] leading-relaxed text-gray-100 font-light">
                کافه تو ، طعم آرامش در قلب شهر
              </p>

              <div className="space-y-3 pt-2">
                <div className="flex items-center justify-center md:justify-start gap-2 text-gray-200 text-lg">
                  <i className="fa-solid fa-location-dot text-white" />
                  <span>مشهد - وکیل‌آباد</span>
                </div>

                <div className="flex items-center justify-center md:justify-start gap-3 text-gray-200 text-lg">
                  <span className="w-3 h-3 rounded-full bg-lime-400 shadow-[0_0_12px_#00ff4c]" />
                  <span>سفارش می‌پذیریم</span>
                </div>
              </div>
            </div>
          </div>
        </section>
        </>
    )
}
