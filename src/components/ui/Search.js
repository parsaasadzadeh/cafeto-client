


export default function Search() {
    return (
        <>
   <div className="flex flex-col md:flex-row items-stretch gap-4">
            {/* سرچ */}
            <div className="w-full md:w-[280px]">
              <div className="bg-white rounded-[1.6rem] border border-gray-200 h-[72px] flex items-center px-3 soft-shadow">
                <button className="w-14 h-14 rounded-[1rem] bg-[#0b7a52] text-white flex items-center justify-center text-xl hover:bg-[#086743] transition">
                  <i className="fa-solid fa-magnifying-glass" />
                </button>
                <input
                  type="text"
                  placeholder="جستجو..."
                  className="bg-transparent w-full px-4 text-lg text-gray-700 placeholder:text-gray-400 outline-none"
                />
              </div>
            </div>

            {/* فیلترها */}
            <div className="flex-1">
              <div className="bg-white rounded-[1.6rem] border border-gray-200 min-h-[72px] px-3 py-2 flex flex-wrap items-center gap-3 soft-shadow">
                <button className="px-7 h-14 rounded-[1rem] bg-gray-100 text-gray-800 font-bold text-lg">
                  همه
                </button>
                <button className="px-6 h-14 rounded-[1rem] text-gray-700 font-medium text-lg hover:bg-gray-50 transition">
                  نوشیدنی سرد
                </button>
                <button className="px-6 h-14 rounded-[1rem] text-gray-700 font-medium text-lg hover:bg-gray-50 transition">
                  نوشیدنی گرم
                </button>
                <button className="px-6 h-14 rounded-[1rem] text-gray-700 font-medium text-lg hover:bg-gray-50 transition">
                  شیرینی‌ها
                </button>
              </div>
            </div>
          </div>
        </>
    )
}