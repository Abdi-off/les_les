import Image from "next/image";

export default function Home() {
  return (
    <div>
      <div className="sticky top-0 z-50 flex justify-between items-center pl-20 pr-20 py-4 bg-white border-b border-gray-200">
        <div className="text-xl font-bold text-gray-900">LesAbdi</div>
        <div className="flex gap-6 items-center">
          <a href="#" className="text-gray-600 hover:text-gray-900">Home</a>
          <a href="#" className="text-gray-600 hover:text-gray-900">Courses</a>
          <button className="bg-gray-900 text-white px-4 py-2 rounded-full hover:bg-gray-700 transition-shadow cursor-pointer">
            Login
          </button>
        </div>
      </div>
      <div className="flex justify-between items-center pl-20 pr-20 py-16 bg-blue-50 w-full">
        <div className="flex flex-col gap-4 max-w-xl">
          <h1 className="text-3xl font-bold text-gray-900">
            Belajar Skill Baru, Kapan Saja
          </h1>
          <p className="text-gray-600">
            Kursus praktis untuk membantumu berkembang di dunia teknologi.
          </p>
          <button className="w-fit bg-gradient-to-r from-blue-300 to-blue-200 text-white px-6 py-3 rounded-full hover:bg-blue-600 transition-shadow cursor-pointer">
            Jelajahi Kursus
          </button>
        </div>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pl-20 pr-20 py-16 bg-white">
        <div className="rounded-xl p-4 bg-white shadow-md hover:shadow-xl hover:-translate-y-1 transition-shadow cursor-pointer">
          <Image
            className="w-full rounded-lg"
            src="/image/1.jpg"
            alt="Kursus Next.js"
            width={300}
            height={180}
          />
          <div className="pt-4">
            <span className="text-xs font-semibold px-2 py-1 rounded-full bg-green-100 text-green-700">
              Beginner
            </span>
            <div className="text-lg font-bold text-gray-900 mt-2">
              Belajar Next.js dari Nol
            </div>
            <div className="text-sm text-gray-500 mt-1 line-clamp-2">
              Kuasai dasar routing, komponen, dan server actions di Next.js.
            </div>
            <div className="font-bold text-gray-900 mt-3">Rp 111.000</div>
            <button className="w-full mt-3 bg-gray-900 text-white py-2 rounded-lg hover:bg-gray-700 transition-shadow cursor-pointer">
              Beli / Ikuti
            </button>
          </div>
        </div>
        <div className="rounded-xl p-4 bg-white shadow-md hover:shadow-xl hover:-translate-y-1 transition-shadow cursor-pointer">
          <Image
            className="w-full rounded-lg"
            src="/image/1.jpg"
            alt="Kursus Tailwind"
            width={300}
            height={180}
          />
          <div className="pt-4">
            <span className="text-xs font-semibold px-2 py-1 rounded-full bg-orange-100 text-orange-700">
              Popular
            </span>
            <div className="text-lg font-bold text-gray-900 mt-2">
              Tailwind CSS Mastery
            </div>
            <div className="text-sm text-gray-500 mt-1 line-clamp-2">
              Bangun UI modern dengan cepat memakai utility-first CSS.
            </div>
            <div className="font-bold text-gray-900 mt-3">Rp 189.000</div>
            <button className="w-full mt-3 bg-gray-900 text-white py-2 rounded-lg hover:bg-gray-700 transition-shadow cursor-pointer">
              Beli / Ikuti
            </button>
          </div>
        </div>
        <div className="rounded-xl p-4 bg-white shadow-md hover:shadow-xl hover:-translate-y-1 transition-shadow cursor-pointer">
          <Image
            className="w-full rounded-lg"
            src="/image/1.jpg"
            alt="Kursus TypeScript"
            width={300}
            height={180}
          />
          <div className="pt-4">
            <span className="text-xs font-semibold px-2 py-1 rounded-full bg-green-100 text-green-700">
              Beginner
            </span>
            <div className="text-lg font-bold text-gray-900 mt-2">
              TypeScript untuk Pemula
            </div>
            <div className="text-sm text-gray-500 mt-1 line-clamp-2">
              Pahami tipe data, interface, dan generic dengan contoh nyata.
            </div>
            <div className="font-bold text-gray-900 mt-3">Rp 199.000</div>
            <button className="w-full mt-3 bg:linear-to-r from-yellow-500 to-yellow-200 text-white py-2 rounded-lg hover:bg-gray-700 transition-shadow cursor-pointer">
              Beli / Ikuti
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}