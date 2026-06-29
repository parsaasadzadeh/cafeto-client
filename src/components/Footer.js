import Image from "next/image";

export default function Footer() {
    return (
        <>
            {/* FOOTER */}
            <footer>
                <div className="rounded-[2.2rem] overflow-hidden flex flex-col md:flex-row-reverse soft-shadow">
                    <div className="bg-[#0b7a52] text-white md:w-1/2 p-8 md:p-10 text-center md:text-right">
                        <div className="flex items-center justify-center md:justify-start gap-3 mb-5">
                            <div className="w-14 h-14 rounded-xl bg-white flex items-center justify-center text-[#0b7a52] text-2xl relative overflow-hidden">
                                <Image
                                    src="/logocafe.png"
                                    alt="کافیتو"
                                    fill
                                    sizes="56px"
                                    className="object-cover"
                                    />
                            </div>
                            <h3 className="text-3xl font-black">کافه کافیتو</h3>
                        </div>

                        <p className="text-xl leading-10 text-white/95">
                            کافه کافیتو جایی‌ست که عطر دانه‌های تازه‌برشته‌شده، با حال و هوای گرم و صمیمی در هم
                            می‌آمیزد. اینجا می‌توانید طعم واقعی قهوه را تجربه کنید، در آرامش بنشینید و
                            لحظه‌های خاص خود را بسازید.
                        </p>
                    </div>

                    <div className="hidden md:block stitched-line bg-[#0b7a52]" />

                    <div className="bg-[#2a2a2a] text-white md:w-1/2 p-8 md:p-10 text-center">
                        <h4 className="text-2xl font-bold mb-4">کافیتو در شبکه‌های اجتماعی</h4>
                        <div className="flex justify-center gap-3 mb-8">
                            <a
                                href="#"
                                className="w-12 h-12 rounded-xl bg-white/10 hover:bg-white/20 flex items-center justify-center text-xl"
                                >
                                <i className="fa-brands fa-whatsapp" />
                            </a>
                            <a
                                href="#"
                                className="w-12 h-12 rounded-xl bg-white/10 hover:bg-white/20 flex items-center justify-center text-xl"
                                >
                                <i className="fa-brands fa-instagram" />
                            </a>
                            <a
                                href="#"
                                className="w-12 h-12 rounded-xl bg-white/10 hover:bg-white/20 flex items-center justify-center text-xl"
                                >
                                <i className="fa-brands fa-youtube" />
                            </a>
                            <a
                                href="#"
                                className="w-12 h-12 rounded-xl bg-white/10 hover:bg-white/20 flex items-center justify-center text-xl"
                                >
                                <i className="fa-brands fa-telegram" />
                            </a>
                        </div>

                        <h4 className="text-2xl font-bold mb-4">با ما در ارتباط باش</h4>
                        <div className="space-y-3 text-xl text-gray-300">
                            <p className="flex items-center justify-center gap-2">
                                <i className="fa-solid fa-location-dot text-[#0b7a52]" />
                                <span>مشهد - وکیل‌آباد </span>
                            </p>
                            <p className="flex items-center justify-center gap-2" dir="ltr">
                                <i className="fa-solid fa-phone text-[#0b7a52]" />
                                <span>0912345678 </span>
                            </p>
                        </div>

                        {/* بخش کپی‌رایت */}
                        <div className="text-center text-white/60 py-6 text-sm md:text-base">
                            طراحی و توسعه داده شده توسط{" "}
                            <a
                                href="https://parsaasadzadeh.ir"
                                target={"_blank"}
                                className="text-[#0b7a52] hover:text-white transition-colors font-bold underline decoration-wavy underline-offset-4"
                                >
                                پارسا اسدزاده
                            </a>
                        </div>
                    </div>
                </div>
            </footer>
        </>
    )
}
                           
