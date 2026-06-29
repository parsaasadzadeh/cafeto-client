
import Image from "next/image";


export default function Item(){
    return(
        <>
         <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-white border border-gray-200 rounded-[1.8rem] p-4 soft-shadow">
              <div className="flex flex-row-reverse items-start gap-4">
                <div className="w-32 h-32 rounded-[1rem] bg-gray-100 border border-gray-200 flex items-center justify-center shrink-0 overflow-hidden relative">
                  <Image
                    src="/cookie1.webp"
                    alt="کروسان"
                    fill
                    sizes="128px"
                    className="object-cover"
                  />
                </div>
                <div className="flex-1 text-right">
                  <h3 className="text-2xl font-bold text-gray-800 mb-2">کروسان</h3>
                  <p className="text-gray-500 text-lg leading-9">
                    خمیر کره‌ای ورقه‌ای، سبک، لایه لایه و خوش عطر
                  </p>
                  <p className="text-gray-600 text-xl mt-2">
                    قیمت: <span className="font-medium">۱۷۰ هزار تومان</span>
                  </p>
                </div>
              </div>
              <button className="mt-4 w-full h-14 rounded-[1rem] bg-gray-100 text-gray-600 text-xl hover:bg-gray-200 transition">
                مشاهده جزئیات و افزودنی‌ها
              </button>
            </div>

            <div className="bg-white border border-gray-200 rounded-[1.8rem] p-4 soft-shadow">
              <div className="flex flex-row-reverse items-start gap-4">
                <div className="w-32 h-32 rounded-[1rem] bg-gray-100 border border-gray-200 flex items-center justify-center shrink-0 overflow-hidden relative">
                  <Image
                    src="/cookie2.webp"
                    alt="کلد برو"
                    fill
                    sizes="128px"
                    className="object-cover"
                  />
                </div>
                <div className="flex-1 text-right">
                  <h3 className="text-2xl font-bold text-gray-800 mb-2">کلد برو</h3>
                  <p className="text-gray-500 text-lg leading-9">
                    قهوه سرد دم با عصاره‌گیری طولانی در آب سرد
                  </p>
                  <p className="text-gray-600 text-xl mt-2">
                    قیمت: <span className="font-medium">۱۷۰ هزار تومان</span>
                  </p>
                </div>
              </div>
              <button className="mt-4 w-full h-14 rounded-[1rem] bg-gray-100 text-gray-600 text-xl hover:bg-gray-200 transition">
                مشاهده جزئیات و افزودنی‌ها
              </button>
            </div>
          </div>
        </>
    )
}