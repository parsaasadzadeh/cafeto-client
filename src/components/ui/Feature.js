


export default function Feature (){
    return(
        <>
        <div className="bg-[#f3f3f3] border border-gray-200 rounded-[2rem] p-4 md:p-5 soft-shadow">
            <div className="flex items-center justify-between mb-5">
              <h2 className="text-2xl md:text-[2rem] font-black text-[#0b7a52]">
                ویژگی های کافیتو
              </h2>
              <div className="flex gap-2">
                <button className="w-12 h-12 rounded-xl bg-white border border-gray-200 text-gray-400 text-xl flex items-center justify-center">
                  <i className="fa-solid fa-chevron-right" />
                </button>
                <button className="w-12 h-12 rounded-xl bg-white border border-gray-200 text-gray-300 text-xl flex items-center justify-center">
                  <i className="fa-solid fa-chevron-left" />
                </button>
              </div>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <div className="bg-white rounded-[1.3rem] border border-gray-200 p-8 text-center space-y-4">
                <i className="fa-solid fa-guitar text-5xl text-black" />
                <p className="text-2xl text-gray-700">موسیقی زنده</p>
              </div>
              <div className="bg-white rounded-[1.3rem] border border-gray-200 p-8 text-center space-y-4">
                <i className="fa-solid fa-glass-water text-5xl text-black" />
                <p className="text-2xl text-gray-700">آب رایگان</p>
              </div>
              <div className="bg-white rounded-[1.3rem] border border-gray-200 p-8 text-center space-y-4">
                <i className="fa-solid fa-battery-three-quarters text-5xl text-black" />
                <p className="text-2xl text-gray-700">امکان شارژ</p>
              </div>
              <div className="bg-white rounded-[1.3rem] border border-gray-200 p-8 text-center space-y-4">
                <i className="fa-solid fa-ticket text-5xl text-black" />
                <p className="text-2xl text-gray-700">قابل رزرو</p>
              </div>
            </div>
          </div>
        </>
    )
}