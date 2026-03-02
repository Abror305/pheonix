"use-client"

import { CheckCircle, Handshake, Package, Truck } from "lucide-react";

export default function About() {

    const services = [
        {
            icon: <Truck className="w-6 h-6 text-gray-900" />,
            title: "Tezkor yetkazib berish",
            desc: "Katta ombor zahiralari bizga har qanday hajmdagi buyurtmalarni 1-3 ish kuni ichida bajarishga imkon beradi.",
        },
        {
            icon: <Handshake className="w-6 h-6 text-gray-900" />,
            title: "Individual yondashuv",
            desc: "Menejer mato namunalari bilan korxonangizga kelib ko'rishi mumkin.",
        },
        {
            icon: <CheckCircle className="w-6 h-6 text-gray-900" />,
            title: "Sifat kafolatlari",
            desc: "Maxsus kiyimlarimiz e'lon qilingan xususiyatlarga mos keladi. Mustahkam, yirtilishga chidamli, parvarish qilishda muammosiz. Sertifikatlar va sinov protokollari taqdim etiladi.",
        },
        {
            icon: <Package className="w-6 h-6 text-gray-900" />,
            title: "Minimal buyurtma yo'q",
            desc: "Siz bitta mahsulot ham, katta partiya ham xarid qilishingiz mumkin.",
        },
    ];
    return (
        <div className="min-h-screen bg-white text-gray-800 font-sans my-10 ">
            <hr className="text-yellow-400 border-b-2 " />

            <div className="max-w-7xl mx-auto px-6 py-12 grid grid-cols-1 lg:grid-cols-2 gap-12">

                <div className="space-y-10">

                    <section>
                        <h2 className="text-xl font-bold border-b-2 border-base-100 pb-2 mb-1">
                            Biz haqimizda
                        </h2>
                        <p className="text-gray-700 leading-relaxed text-sm">
                            <strong>«Blackphoenix»</strong> — turli soha korxonalari uchun ishonchli ishchi kiyimlar
                            va individual himoya vositalarini ishlab chiqaruvchi hamda yetkazib beruvchi kompaniya.
                            Biz 2021-yildan buyon faoliyat ko'rsatib kelmoqdamiz. Quyidagi yo'nalishlar bo'yicha ishlaymiz:
                        </p>
                        <ul className="mt-4 space-y-2 text-sm text-gray-700 list-disc list-inside">
                            <li>Innovatsion matolar, pigmentlar va singdirgichlarni ishlab chiqish;</li>
                            <li>Soha, gavda tuzilishi va moda tendensiyalarini hisobga olgan holda forma loyihalash;</li>
                            <li>Ishlab chiqarish;</li>
                            <li>Himoya to'plamlarini ishlab chiqish;</li>
                            <li>Himoya to'plamlarini individuallashtirish — kiyim va himoya vositalariga logotip bosish.</li>
                            <li>Menejer mato namunalari bilan korxonangizga kelib ko'rishi mumkin.</li>
                        </ul>
                    </section>

                    <section>
                        <h2 className="text-xl font-bold border-b-2 border-base-100 pb-2 mb-4">
                            Bizning assortiment
                        </h2>
                        <p className="text-gray-700 leading-relaxed text-sm">
                            Biz xizmat ko'rsatish sohasidagi korxonalar xodimlariga chiroyli va qulay kiyimlar taklif etamiz,
                            chunki taqdimotli ko'rinish muvaffaqiyatning asosiy omillaridan biridir.
                            Shuningdek, assortimentimizda agressiv kimyoviy moddalar, ifloslanagan havo bilan ishlashda,
                            og'ir narsalarning tushib ketishi xavfi yuqori bo'lgan sharoitlarda himoya qiluvchi maxsus kiyimlar mavjud.
                        </p>
                        <p className="text-sm font-semibold mt-4 mb-2 text-gray-800">Bizda siz quyidagilarni buyurtma qilishingiz mumkin:</p>
                        <ul className="space-y-2 text-sm text-gray-700 list-disc list-inside">
                            <li>Yozgi, qishki, mavsumiy maxsus kiyimlar — suv o'tkazmaydigan va shamoldan himoyalovchi modellari mavjud;</li>
                            <li>Signal forma va inventar — GOST talablariga muvofiq svetootrazhayuschiy elementlar bilan;</li>
                            <li>Himoya vositalari — qo'lqoplar, ko'zoynak, niqoblar, dubulg'alar, tizzaliklar, dielektrik gilamchalar;</li>
                            <li>Maxsus poyabzal va tegishli tovarlar (tagkiyimlar, paypoqlar) — jumladan delingdan himoya qiluvchi modellari.</li>
                        </ul>
                    </section>

                </div>

                <div className="space-y-10">

                    <section>
                        <h2 className="text-xl font-bold border-b-2 border-base-100 pb-2 mb-4">
                            Bizning afzalliklarimiz
                        </h2>

                        <div className="space-y-4">
                            {services.map((item) => (
                                <div key={item.title} className="flex items-start gap-3">
                                    <span className="text-2xl mt-0.5">{item.icon}</span>
                                    <div>
                                        <p className="font-semibold text-sm text-gray-900">{item.title}.</p>
                                        <p className="text-sm text-gray-600">{item.desc}</p>
                                    </div>
                                </div>
                            ))}
                        </div>


                    </section>

                    <section>
                        <h2 className="text-xl font-bold border-b-2 border-base-100 pb-2 mb-4">
                            Buyurtma berish
                        </h2>
                        <p className="text-sm text-gray-700 leading-relaxed">
                            Saytda mahsulotni tanlab, telefon raqamingizni to'g'ri kiriting — buyurtma ma'lumotlaringiz
                            adminlarimizga tushadi va ular siz bilan tez orada bog'lanib, mahsulotni yetkazib berish
                            tafsilotlarini kelishib oladi. Shuningdek, buyurtmani telefon orqali yoki onlayn-chat
                            orqali ham berishingiz mumkin.
                        </p>
                        <div className="mt-4 bg-yellow-50 border border-base-100 rounded-lg p-4 text-sm text-gray-700">
                            <p className="font-semibold text-yellow-700 mb-1">📞 Muhim eslatma:</p>
                            <p>
                                Telefon raqamingizni to'g'ri kiriting — adminlarimiz faqat shu raqam orqali
                                siz bilan bog'lanadi va mahsulotni yetkazib beradi.
                            </p>
                        </div>
                    </section>

                </div>
            </div>
        </div>
    );
}