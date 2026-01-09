"use client"

import { useState, useEffect } from "react"

type TabId =
  | "elementary-home"
  | "middle-home"
  | "high-home"
  | "senior-home"
  | "elementary-online"
  | "middle-online"
  | "high-online"
  | "senior-online"

export default function TuitionPage() {
  const [activeHomeTab, setActiveHomeTab] = useState<TabId>("elementary-home")
  const [activeOnlineTab, setActiveOnlineTab] = useState<TabId>("elementary-online")
  const [selectedRow, setSelectedRow] = useState<string | null>(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("animate-fade-in-up")
          }
        })
      },
      { threshold: 0.1 },
    )

    const sections = document.querySelectorAll(".observe-section")
    sections.forEach((section) => observer.observe(section))

    return () => observer.disconnect()
  }, [])

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId)
    if (element) {
      element.scrollIntoView({ behavior: "smooth", block: "start" })
    }
  }

  const handleRowClick = (rowId: string) => {
    setSelectedRow(selectedRow === rowId ? null : rowId)
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50/30 to-purple-50/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-10">
        {/* Header */}
        <header className="text-center mb-10 sm:mb-16 p-6 sm:p-12 bg-white rounded-2xl sm:rounded-3xl shadow-xl observe-section opacity-0 translate-y-8">
          <h1 className="text-3xl sm:text-5xl font-bold mb-4 sm:mb-6 bg-gradient-to-r from-indigo-600 via-purple-600 to-indigo-600 bg-clip-text text-transparent">
            강쌤과외 수업료 안내
          </h1>
          <p className="text-base sm:text-xl text-slate-600 max-w-2xl mx-auto mb-6 sm:mb-10 leading-relaxed px-2">
            학생의 수준, 목표, 시기마다 달라지는 수업 목적에 맞춰
            <br className="hidden sm:block" />
            <strong className="text-slate-800">정규수업 · 프라이빗 수업 · 서브튜터 수업</strong>을 각각 구성했습니다.
          </p>

          {/* Quick Navigation */}
          <nav className="flex flex-wrap gap-3 sm:gap-4 justify-center">
            {[
              { id: "section1", icon: "🏠", text: "방문수업" },
              { id: "section2", icon: "⭐", text: "프라이빗 수업" },
              { id: "section3", icon: "📚", text: "서브튜터 수업" },
              { id: "section4", icon: "💻", text: "온라인 수업" },
            ].map((item) => (
              <button
                key={item.id}
                onClick={() => scrollToSection(item.id)}
                className="group flex items-center gap-2 sm:gap-3 px-5 sm:px-7 py-3 sm:py-4 bg-gradient-to-r from-indigo-600 to-purple-600 text-white rounded-full font-semibold shadow-lg hover:shadow-xl hover:-translate-y-1 active:translate-y-0 transition-all duration-300 min-w-[140px] sm:min-w-[160px] justify-center text-sm sm:text-base"
              >
                <span className="text-lg sm:text-xl">{item.icon}</span>
                <span>{item.text}</span>
              </button>
            ))}
          </nav>
        </header>

        {/* Section 1: 방문수업 */}
        <section
          id="section1"
          className="observe-section opacity-0 translate-y-8 mb-8 sm:mb-12 bg-white rounded-2xl sm:rounded-3xl shadow-xl overflow-hidden hover:-translate-y-2 transition-transform duration-300"
        >
          <div className="bg-gradient-to-r from-indigo-600 to-purple-600 text-white p-6 sm:p-10 text-center">
            <div className="text-3xl sm:text-4xl mb-3 sm:mb-4">1️⃣</div>
            <h2 className="text-2xl sm:text-3xl font-bold mb-2">방문수업</h2>
            <p className="text-base sm:text-lg opacity-95">맞춤형 1:1 수업</p>
          </div>

          <div className="p-6 sm:p-10">
            {/* Objectives */}
            <div className="bg-indigo-50 p-5 sm:p-6 rounded-2xl mb-6 sm:mb-8 border-l-4 border-indigo-600">
              <h3 className="text-indigo-700 font-bold text-lg sm:text-xl mb-3 sm:mb-4">🎯 핵심 목적</h3>
              <ul className="space-y-2 sm:space-y-3">
                {[
                  "자기주도 학습력 / 메타인지 / 학습 목표 설정 능력 강화",
                  "학생의 성향과 수준에 맞춘 장기 성장 기반 수업",
                  "강쌤과외 전용 정밀 보고 시스템을 통해 학습 데이터 관리",
                ].map((item, idx) => (
                  <li key={idx} className="flex items-start gap-2 sm:gap-3 text-sm sm:text-base">
                    <span className="text-indigo-600 font-bold flex-shrink-0">✓</span>
                    <span className="text-slate-700">{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Teacher Grades */}
            <div className="mb-6 sm:mb-8">
              <h3 className="text-xl sm:text-2xl font-bold mb-4 sm:mb-6 text-slate-800">🧑‍🏫 강사 등급별 안내</h3>
              <div className="overflow-x-auto rounded-xl shadow-lg">
                <table className="w-full border-collapse">
                  <thead>
                    <tr className="bg-indigo-600 text-white">
                      <th className="p-3 sm:p-4 text-left text-sm sm:text-base font-semibold">수업명</th>
                      <th className="p-3 sm:p-4 text-left text-sm sm:text-base font-semibold">학력 및 경력 기준</th>
                      <th className="p-3 sm:p-4 text-left text-sm sm:text-base font-semibold">추천 대상</th>
                    </tr>
                  </thead>
                  <tbody className="bg-white">
                    {[
                      { name: "Standard", criteria: "일반 대학생 강사", target: "기초 개념 및 습관 형성" },
                      {
                        name: "Advanced",
                        criteria: "고학력 강사 (SKY, 의치한, 과기원 등) 또는 학사 졸업 이상",
                        target: "안정적인 성적관리 및 중상위권 학생",
                      },
                      {
                        name: "Master",
                        criteria: "고학력 + 과외 경력 3년 이상",
                        target: "고난도 내신/수능/논술 대비 전략 수업",
                      },
                    ].map((grade, idx) => (
                      <tr key={idx} className="border-b border-slate-200 hover:bg-indigo-50/50 transition-colors">
                        <td className="p-3 sm:p-4 font-bold text-sm sm:text-base text-slate-800">{grade.name}</td>
                        <td className="p-3 sm:p-4 text-sm sm:text-base text-slate-700">{grade.criteria}</td>
                        <td className="p-3 sm:p-4 text-sm sm:text-base text-slate-700">{grade.target}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            {/* Price Section with Tabs */}
            <div>
              <h3 className="text-xl sm:text-2xl font-bold mb-4 sm:mb-6 text-slate-800">
                💰 수업료 안내 (월 4회 기준, 1:1 방문 수업)
              </h3>

              <div className="bg-blue-50 text-center text-xs sm:text-sm text-slate-600 p-3 sm:p-4 rounded-lg mb-4 sm:mb-6">
                📌 표는 좌우로 스크롤 가능합니다. 모바일에서는 화면을 옆으로 밀어 가격을 확인해주세요.
              </div>

              {/* Tabs */}
              <div className="flex bg-slate-100 rounded-full p-1 sm:p-1.5 mb-4 sm:mb-6 overflow-x-auto">
                {[
                  { id: "elementary-home", label: "🟦 초등학생" },
                  { id: "middle-home", label: "🟩 중학생" },
                  { id: "high-home", label: "🟨 고등학생" },
                  { id: "senior-home", label: "🟥 고3/재수생" },
                ].map((tab) => (
                  <button
                    key={tab.id}
                    onClick={() => setActiveHomeTab(tab.id as TabId)}
                    className={`flex-1 px-4 sm:px-6 py-2.5 sm:py-3 rounded-full font-semibold transition-all duration-300 whitespace-nowrap text-xs sm:text-base ${
                      activeHomeTab === tab.id
                        ? "bg-white text-indigo-600 shadow-md"
                        : "text-slate-600 hover:text-slate-800"
                    }`}
                  >
                    {tab.label}
                  </button>
                ))}
              </div>

              {/* Tab Contents */}
              <PriceTable
                isActive={activeHomeTab === "elementary-home"}
                data={[
                  { time: "90분", freq: "주 1회", standard: "200,000원", advanced: "250,000원", master: "300,000원" },
                  { time: "120분", freq: "주 1회", standard: "240,000원", advanced: "310,000원", master: "370,000원" },
                  { time: "90분", freq: "주 2회", standard: "400,000원", advanced: "500,000원", master: "600,000원" },
                  { time: "120분", freq: "주 2회", standard: "490,000원", advanced: "610,000원", master: "740,000원" },
                  { time: "90분", freq: "주 3회", standard: "600,000원", advanced: "750,000원", master: "890,000원" },
                  {
                    time: "120분",
                    freq: "주 3회",
                    standard: "730,000원",
                    advanced: "920,000원",
                    master: "1,110,000원",
                  },
                ]}
                selectedRow={selectedRow}
                onRowClick={handleRowClick}
                prefix="elem-home"
              />

              <PriceTable
                isActive={activeHomeTab === "middle-home"}
                data={[
                  { time: "90분", freq: "주 1회", standard: "230,000원", advanced: "280,000원", master: "330,000원" },
                  { time: "120분", freq: "주 1회", standard: "280,000원", advanced: "350,000원", master: "410,000원" },
                  { time: "90분", freq: "주 2회", standard: "460,000원", advanced: "560,000원", master: "650,000원" },
                  { time: "120분", freq: "주 2회", standard: "560,000원", advanced: "690,000원", master: "820,000원" },
                  { time: "90분", freq: "주 3회", standard: "690,000원", advanced: "840,000원", master: "980,000원" },
                  {
                    time: "120분",
                    freq: "주 3회",
                    standard: "840,000원",
                    advanced: "1,040,000원",
                    master: "1,230,000원",
                  },
                ]}
                selectedRow={selectedRow}
                onRowClick={handleRowClick}
                prefix="mid-home"
              />

              <PriceTable
                isActive={activeHomeTab === "high-home"}
                data={[
                  { time: "90분", freq: "주 1회", standard: "250,000원", advanced: "320,000원", master: "350,000원" },
                  { time: "120분", freq: "주 1회", standard: "310,000원", advanced: "390,000원", master: "440,000원" },
                  { time: "90분", freq: "주 2회", standard: "500,000원", advanced: "600,000원", master: "690,000원" },
                  { time: "120분", freq: "주 2회", standard: "610,000원", advanced: "740,000원", master: "870,000원" },
                  { time: "90분", freq: "주 3회", standard: "750,000원", advanced: "890,000원", master: "1,040,000원" },
                  {
                    time: "120분",
                    freq: "주 3회",
                    standard: "920,000원",
                    advanced: "1,110,000원",
                    master: "1,310,000원",
                  },
                ]}
                selectedRow={selectedRow}
                onRowClick={handleRowClick}
                prefix="high-home"
              />

              <PriceTable
                isActive={activeHomeTab === "senior-home"}
                data={[
                  { time: "90분", freq: "주 1회", standard: "280,000원", advanced: "330,000원", master: "370,000원" },
                  { time: "120분", freq: "주 1회", standard: "350,000원", advanced: "410,000원", master: "470,000원" },
                  { time: "90분", freq: "주 2회", standard: "560,000원", advanced: "650,000원", master: "750,000원" },
                  { time: "120분", freq: "주 2회", standard: "690,000원", advanced: "820,000원", master: "950,000원" },
                  { time: "90분", freq: "주 3회", standard: "840,000원", advanced: "980,000원", master: "1,120,000원" },
                  {
                    time: "120분",
                    freq: "주 3회",
                    standard: "1,040,000원",
                    advanced: "1,230,000원",
                    master: "1,420,000원",
                  },
                ]}
                selectedRow={selectedRow}
                onRowClick={handleRowClick}
                prefix="sen-home"
              />
            </div>
          </div>
        </section>

        {/* Divider */}
        <div className="h-1.5 bg-gradient-to-r from-indigo-600 to-purple-600 rounded-full my-8 sm:my-12" />

        {/* Section 2: 프라이빗 수업 */}
        <section
          id="section2"
          className="observe-section opacity-0 translate-y-8 mb-8 sm:mb-12 bg-white rounded-2xl sm:rounded-3xl shadow-xl overflow-hidden hover:-translate-y-2 transition-transform duration-300"
        >
          <div className="bg-gradient-to-r from-indigo-600 to-purple-600 text-white p-6 sm:p-10 text-center">
            <div className="text-3xl sm:text-4xl mb-3 sm:mb-4">2️⃣</div>
            <h2 className="text-2xl sm:text-3xl font-bold mb-2">프라이빗 수업</h2>
            <p className="text-base sm:text-lg opacity-95">원장 직강</p>
          </div>

          <div className="p-6 sm:p-10">
            <div className="bg-indigo-50 p-5 sm:p-6 rounded-2xl mb-6 sm:mb-8 border-l-4 border-indigo-600">
              <h3 className="text-indigo-700 font-bold text-lg sm:text-xl mb-3 sm:mb-4">🎯 핵심 목적</h3>
              <ul className="space-y-2 sm:space-y-3">
                {[
                  "사고 구조부터 전략까지 설계하는 초정밀 프리미엄 수업",
                  "사관학교 / 논술 / 미국대학 / 진로 설계 / 전과목 통합 등 특수목적 수업 가능",
                  "진단 → 설계 → 관리 → 피드백까지 전 과정 통합 운영",
                ].map((item, idx) => (
                  <li key={idx} className="flex items-start gap-2 sm:gap-3 text-sm sm:text-base">
                    <span className="text-indigo-600 font-bold flex-shrink-0">✓</span>
                    <span className="text-slate-700">{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="bg-gradient-to-r from-indigo-600 to-purple-600 text-white p-5 sm:p-7 rounded-2xl mb-6 sm:mb-8">
              <h4 className="font-bold text-lg sm:text-xl mb-3 sm:mb-4">🔄 수업 운영 안내</h4>
              <p className="leading-relaxed text-sm sm:text-base">
                프라이빗 수업은 <strong>컨설팅 성격의 단회성 수업</strong>으로 운영되며,
                <br className="hidden sm:block" />
                <strong>기본 1개월 단위 진행 / 요청 시 최대 3개월까지 가능</strong>합니다.
                <br />
                <br />
                이후에는 <strong>강쌤과외의 전담 강사로 연계되어 수업이 전환되며, 지속적인 관리</strong>가 이어집니다.
              </p>
            </div>

            <h3 className="text-xl sm:text-2xl font-bold mb-4 sm:mb-6 text-slate-800">💰 수업료 안내</h3>

            <h4 className="text-lg sm:text-xl font-bold mb-3 sm:mb-4 text-slate-700">
              🏠 오프라인 수업 (원장 직강 방문)
            </h4>
            <div className="bg-blue-50 text-center text-xs sm:text-sm text-slate-600 p-3 sm:p-4 rounded-lg mb-4 sm:mb-6">
              📌 표는 좌우로 스크롤 가능합니다. 모바일에서는 화면을 옆으로 밀어 가격을 확인해주세요.
            </div>
            <div className="overflow-x-auto rounded-xl shadow-lg mb-4 sm:mb-6">
              <table className="w-full border-collapse">
                <thead>
                  <tr className="bg-gradient-to-r from-indigo-600 to-purple-600 text-white">
                    <th className="p-3 sm:p-4 text-center text-xs sm:text-base font-semibold">수업 시간</th>
                    <th className="p-3 sm:p-4 text-center text-xs sm:text-base font-semibold">대상</th>
                    <th className="p-3 sm:p-4 text-center text-xs sm:text-base font-semibold">수업료 (월 4주)</th>
                    <th className="p-3 sm:p-4 text-center text-xs sm:text-base font-semibold">
                      2과목 연강(각 1시간×2)
                    </th>
                  </tr>
                </thead>
                <tbody className="bg-white">
                  {[
                    { time: "90분 (주 1회)", target: "초등가능", price: "500,000원", double: "—" },
                    { time: "120분 (주 1회)", target: "전학년 가능", price: "650,000원", double: "750,000원" },
                    { time: "180분 (주 1회)", target: "전학년 가능", price: "900,000원", double: "—" },
                  ].map((row, idx) => (
                    <tr key={idx} className="border-b border-slate-200 hover:bg-indigo-50/50 transition-colors">
                      <td className="p-3 sm:p-4 text-center text-sm sm:text-base">{row.time}</td>
                      <td className="p-3 sm:p-4 text-center text-sm sm:text-base">{row.target}</td>
                      <td className="p-3 sm:p-4 text-center text-sm sm:text-base font-bold text-indigo-600">
                        {row.price}
                      </td>
                      <td className="p-3 sm:p-4 text-center text-sm sm:text-base font-bold text-indigo-600">
                        {row.double}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div className="bg-amber-50 border border-amber-200 rounded-xl p-4 sm:p-5 mb-6 sm:mb-8 relative">
              <div className="absolute left-4 sm:left-5 top-4 sm:top-5 text-xl sm:text-2xl">💡</div>
              <div className="ml-8 sm:ml-10 text-sm sm:text-base text-slate-700">
                <strong>참고사항:</strong> 고3/재수생의 경우 5만원 추가 비용이 발생합니다.
              </div>
            </div>

            <h4 className="text-lg sm:text-xl font-bold mb-3 sm:mb-4 text-slate-700">
              🌐 온라인 수업 (원장 직강 비대면)
            </h4>
            <div className="overflow-x-auto rounded-xl shadow-lg mb-6 sm:mb-8">
              <table className="w-full border-collapse">
                <thead>
                  <tr className="bg-gradient-to-r from-indigo-600 to-purple-600 text-white">
                    <th className="p-3 sm:p-4 text-center text-xs sm:text-base font-semibold">수업 시간</th>
                    <th className="p-3 sm:p-4 text-center text-xs sm:text-base font-semibold">대상</th>
                    <th className="p-3 sm:p-4 text-center text-xs sm:text-base font-semibold">수업료 (월 4주)</th>
                    <th className="p-3 sm:p-4 text-center text-xs sm:text-base font-semibold">
                      2과목 연강(각 1시간×2)
                    </th>
                  </tr>
                </thead>
                <tbody className="bg-white">
                  {[
                    { time: "90분 (주 1회)", target: "전학년 가능", price: "450,000원", double: "—" },
                    { time: "120분 (주 1회)", target: "전학년 가능", price: "600,000원", double: "700,000원" },
                  ].map((row, idx) => (
                    <tr key={idx} className="border-b border-slate-200 hover:bg-indigo-50/50 transition-colors">
                      <td className="p-3 sm:p-4 text-center text-sm sm:text-base">{row.time}</td>
                      <td className="p-3 sm:p-4 text-center text-sm sm:text-base">{row.target}</td>
                      <td className="p-3 sm:p-4 text-center text-sm sm:text-base font-bold text-indigo-600">
                        {row.price}
                      </td>
                      <td className="p-3 sm:p-4 text-center text-sm sm:text-base font-bold text-indigo-600">
                        {row.double}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div className="bg-gradient-to-r from-indigo-600 to-purple-600 text-white p-5 sm:p-7 rounded-2xl mb-6 sm:mb-8">
              <h4 className="font-bold text-lg sm:text-xl mb-3 sm:mb-4">ℹ️ 왜 2과목 연강은 추가 비용이 발생하나요?</h4>
              <p className="leading-relaxed text-sm sm:text-base">
                2과목 연강 수업은 단순히 수업 시간이 2시간이라는 의미가 아니라,
                <br className="hidden sm:block" />각 과목마다{" "}
                <strong>별도의 학습 진단, 커리큘럼 설계, 과제 피드백, 수업 보고서 작성</strong>이 모두{" "}
                <strong>개별적으로</strong> 이루어집니다.
                <br />
                <br />
                즉, <strong>{"'1명의 학생'이 아닌 '2개의 수업'을 진행하는 것과 유사"}</strong>하며, 이는 수업 준비 및
                사후 관리에 있어 일반 수업보다 <strong>1.7배 이상의 시간과 리소스</strong>가 투입됩니다.
              </p>
            </div>

            <h4 className="text-lg sm:text-xl font-bold mb-3 sm:mb-4 text-slate-700">🧭 컨설팅</h4>
            <div className="overflow-x-auto rounded-xl shadow-lg">
              <table className="w-full border-collapse">
                <thead>
                  <tr className="bg-indigo-600 text-white">
                    <th className="p-3 sm:p-4 text-center text-xs sm:text-base font-semibold">유형</th>
                    <th className="p-3 sm:p-4 text-center text-xs sm:text-base font-semibold">시간</th>
                    <th className="p-3 sm:p-4 text-center text-xs sm:text-base font-semibold">수업료</th>
                  </tr>
                </thead>
                <tbody className="bg-white">
                  <tr className="border-b border-slate-200 hover:bg-indigo-50/50 transition-colors">
                    <td className="p-3 sm:p-4 text-center text-sm sm:text-base">입시 전략 / 진로 상담</td>
                    <td className="p-3 sm:p-4 text-center text-sm sm:text-base">60분</td>
                    <td className="p-3 sm:p-4 text-center text-sm sm:text-base font-bold text-indigo-600">150,000원</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </section>

        {/* Divider */}
        <div className="h-1.5 bg-gradient-to-r from-indigo-600 to-purple-600 rounded-full my-8 sm:my-12" />

        {/* Section 3: 서브튜터 수업 */}
        <section
          id="section3"
          className="observe-section opacity-0 translate-y-8 mb-8 sm:mb-12 bg-white rounded-2xl sm:rounded-3xl shadow-xl overflow-hidden hover:-translate-y-2 transition-transform duration-300"
        >
          <div className="bg-gradient-to-r from-indigo-600 to-purple-600 text-white p-6 sm:p-10 text-center">
            <div className="text-3xl sm:text-4xl mb-3 sm:mb-4">3️⃣</div>
            <h2 className="text-2xl sm:text-3xl font-bold mb-2">서브튜터 수업</h2>
            <p className="text-base sm:text-lg opacity-95">보충형 맞춤 수업</p>
          </div>

          <div className="p-6 sm:p-10">
            <div className="bg-indigo-50 p-5 sm:p-6 rounded-2xl mb-6 sm:mb-8 border-l-4 border-indigo-600">
              <h3 className="text-indigo-700 font-bold text-lg sm:text-xl mb-3 sm:mb-4">🎯 핵심 목적</h3>
              <ul className="space-y-2 sm:space-y-3">
                {[
                  "정규 수업을 보완하며 오답 풀이, 개념 보강, 자기주도 루틴 강화",
                  "정규 수업과 연계된 학생만 신청 가능",
                  "시험 대비 집중 수업 / 진로 멘토링 병행 가능",
                ].map((item, idx) => (
                  <li key={idx} className="flex items-start gap-2 sm:gap-3 text-sm sm:text-base">
                    <span className="text-indigo-600 font-bold flex-shrink-0">✓</span>
                    <span className="text-slate-700">{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <h3 className="text-xl sm:text-2xl font-bold mb-4 sm:mb-6 text-slate-800">
              💰 수업료 안내 (30% 할인 적용 중 / 월 4회)
            </h3>
            <div className="bg-blue-50 text-center text-xs sm:text-sm text-slate-600 p-3 sm:p-4 rounded-lg mb-4 sm:mb-6">
              📌 표는 좌우로 스크롤 가능합니다. 모바일에서는 화면을 옆으로 밀어 가격을 확인해주세요.
            </div>
            <div className="overflow-x-auto rounded-xl shadow-lg mb-4 sm:mb-6">
              <table className="w-full border-collapse">
                <thead>
                  <tr className="bg-gradient-to-r from-indigo-600 to-purple-600 text-white">
                    <th className="p-3 sm:p-4 text-center text-xs sm:text-base font-semibold">학년</th>
                    <th className="p-3 sm:p-4 text-center text-xs sm:text-base font-semibold">수업 시간</th>
                    <th className="p-3 sm:p-4 text-center text-xs sm:text-base font-semibold">방문 수업료</th>
                    <th className="p-3 sm:p-4 text-center text-xs sm:text-base font-semibold">온라인 수업료</th>
                    <th className="p-3 sm:p-4 text-center text-xs sm:text-base font-semibold">온택트 수업료</th>
                  </tr>
                </thead>
                <tbody className="bg-white">
                  {[
                    { grade: "초등", time: "90분 × 4회", visit: "140,000원", online: "110,000원", ontact: "60,000원" },
                    { grade: "중등", time: "90분 × 4회", visit: "160,000원", online: "130,000원", ontact: "80,000원" },
                    { grade: "고등", time: "90분 × 4회", visit: "180,000원", online: "150,000원", ontact: "100,000원" },
                    {
                      grade: "고3/재수",
                      time: "90분 × 4회",
                      visit: "200,000원",
                      online: "170,000원",
                      ontact: "120,000원",
                    },
                  ].map((row, idx) => (
                    <tr key={idx} className="border-b border-slate-200 hover:bg-indigo-50/50 transition-colors">
                      <td className="p-3 sm:p-4 text-center text-sm sm:text-base">{row.grade}</td>
                      <td className="p-3 sm:p-4 text-center text-sm sm:text-base">{row.time}</td>
                      <td className="p-3 sm:p-4 text-center text-sm sm:text-base font-bold text-indigo-600">
                        {row.visit}
                      </td>
                      <td className="p-3 sm:p-4 text-center text-sm sm:text-base font-bold text-indigo-600">
                        {row.online}
                      </td>
                      <td className="p-3 sm:p-4 text-center text-sm sm:text-base font-bold text-indigo-600">
                        {row.ontact}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div className="bg-amber-50 border border-amber-200 rounded-xl p-4 sm:p-5 relative">
              <div className="absolute left-4 sm:left-5 top-4 sm:top-5 text-xl sm:text-2xl">💡</div>
              <div className="ml-8 sm:ml-10 text-sm sm:text-base text-slate-700">
                🎁 <strong>정규수업과 서브튜터를 함께 이용하시면 양쪽 수업료 각 5% 할인 적용됩니다.</strong>
              </div>
            </div>
          </div>
        </section>

        {/* Divider */}
        <div className="h-1.5 bg-gradient-to-r from-indigo-600 to-purple-600 rounded-full my-8 sm:my-12" />

        {/* Section 4: 온라인 수업 */}
        <section
          id="section4"
          className="observe-section opacity-0 translate-y-8 mb-8 sm:mb-12 bg-white rounded-2xl sm:rounded-3xl shadow-xl overflow-hidden hover:-translate-y-2 transition-transform duration-300"
        >
          <div className="bg-gradient-to-r from-indigo-600 to-purple-600 text-white p-6 sm:p-10 text-center">
            <div className="text-3xl sm:text-4xl mb-3 sm:mb-4">4️⃣</div>
            <h2 className="text-2xl sm:text-3xl font-bold mb-2">온라인 수업</h2>
            <p className="text-base sm:text-lg opacity-95">실시간 1:1 수업</p>
          </div>

          <div className="p-6 sm:p-10">
            <div className="bg-indigo-50 p-5 sm:p-6 rounded-2xl mb-6 sm:mb-8 border-l-4 border-indigo-600">
              <h3 className="text-indigo-700 font-bold text-lg sm:text-xl mb-3 sm:mb-4">🎯 핵심 목적</h3>
              <ul className="space-y-2 sm:space-y-3">
                {[
                  "시간과 공간의 제약 없이 효율적인 수업 진행",
                  "동일한 커리큘럼과 피드백 체계",
                  "방문 수업 대비 합리적인 가격으로 제공",
                ].map((item, idx) => (
                  <li key={idx} className="flex items-start gap-2 sm:gap-3 text-sm sm:text-base">
                    <span className="text-indigo-600 font-bold flex-shrink-0">✓</span>
                    <span className="text-slate-700">{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="text-xl sm:text-2xl font-bold mb-4 sm:mb-6 text-slate-800">
                💰 수업료 안내 (월 4회 기준, 1:1 온라인 수업)
              </h3>

              <div className="bg-blue-50 text-center text-xs sm:text-sm text-slate-600 p-3 sm:p-4 rounded-lg mb-4 sm:mb-6">
                📌 표는 좌우로 스크롤 가능합니다. 모바일에서는 화면을 옆으로 밀어 가격을 확인해주세요.
              </div>

              {/* Tabs */}
              <div className="flex bg-slate-100 rounded-full p-1 sm:p-1.5 mb-4 sm:mb-6 overflow-x-auto">
                {[
                  { id: "elementary-online", label: "🟦 초등학생" },
                  { id: "middle-online", label: "🟩 중학생" },
                  { id: "high-online", label: "🟨 고등학생" },
                  { id: "senior-online", label: "🟥 고3/재수생" },
                ].map((tab) => (
                  <button
                    key={tab.id}
                    onClick={() => setActiveOnlineTab(tab.id as TabId)}
                    className={`flex-1 px-4 sm:px-6 py-2.5 sm:py-3 rounded-full font-semibold transition-all duration-300 whitespace-nowrap text-xs sm:text-base ${
                      activeOnlineTab === tab.id
                        ? "bg-white text-indigo-600 shadow-md"
                        : "text-slate-600 hover:text-slate-800"
                    }`}
                  >
                    {tab.label}
                  </button>
                ))}
              </div>

              {/* Tab Contents */}
              <PriceTable
                isActive={activeOnlineTab === "elementary-online"}
                data={[
                  { time: "90분", freq: "주 1회", standard: "160,000원", advanced: "200,000원", master: "240,000원" },
                  { time: "120분", freq: "주 1회", standard: "190,000원", advanced: "240,000원", master: "290,000원" },
                  { time: "90분", freq: "주 2회", standard: "330,000원", advanced: "400,000원", master: "480,000원" },
                  { time: "120분", freq: "주 2회", standard: "380,000원", advanced: "490,000원", master: "590,000원" },
                  { time: "90분", freq: "주 3회", standard: "490,000원", advanced: "600,000원", master: "720,000원" },
                  { time: "120분", freq: "주 3회", standard: "580,000원", advanced: "730,000원", master: "880,000원" },
                ]}
                selectedRow={selectedRow}
                onRowClick={handleRowClick}
                prefix="elem-online"
              />

              <PriceTable
                isActive={activeOnlineTab === "middle-online"}
                data={[
                  { time: "90분", freq: "주 1회", standard: "190,000원", advanced: "230,000원", master: "270,000원" },
                  { time: "120분", freq: "주 1회", standard: "230,000원", advanced: "280,000원", master: "330,000원" },
                  { time: "90분", freq: "주 2회", standard: "380,000원", advanced: "460,000원", master: "540,000원" },
                  { time: "120분", freq: "주 2회", standard: "460,000원", advanced: "560,000원", master: "670,000원" },
                  { time: "90분", freq: "주 3회", standard: "580,000원", advanced: "690,000원", master: "810,000원" },
                  {
                    time: "120분",
                    freq: "주 3회",
                    standard: "690,000원",
                    advanced: "840,000원",
                    master: "1,000,000원",
                  },
                ]}
                selectedRow={selectedRow}
                onRowClick={handleRowClick}
                prefix="mid-online"
              />

              <PriceTable
                isActive={activeOnlineTab === "high-online"}
                data={[
                  { time: "90분", freq: "주 1회", standard: "210,000원", advanced: "250,000원", master: "290,000원" },
                  { time: "120분", freq: "주 1회", standard: "260,000원", advanced: "310,000원", master: "360,000원" },
                  { time: "90분", freq: "주 2회", standard: "420,000원", advanced: "500,000원", master: "580,000원" },
                  { time: "120분", freq: "주 2회", standard: "510,000원", advanced: "610,000원", master: "720,000원" },
                  { time: "90분", freq: "주 3회", standard: "630,000원", advanced: "750,000원", master: "860,000원" },
                  {
                    time: "120분",
                    freq: "주 3회",
                    standard: "770,000원",
                    advanced: "920,000원",
                    master: "1,080,000원",
                  },
                ]}
                selectedRow={selectedRow}
                onRowClick={handleRowClick}
                prefix="high-online"
              />

              <PriceTable
                isActive={activeOnlineTab === "senior-online"}
                data={[
                  { time: "90분", freq: "주 1회", standard: "240,000원", advanced: "280,000원", master: "320,000원" },
                  { time: "120분", freq: "주 1회", standard: "290,000원", advanced: "350,000원", master: "400,000원" },
                  { time: "90분", freq: "주 2회", standard: "480,000원", advanced: "560,000원", master: "630,000원" },
                  { time: "120분", freq: "주 2회", standard: "590,000원", advanced: "690,000원", master: "790,000원" },
                  { time: "90분", freq: "주 3회", standard: "720,000원", advanced: "840,000원", master: "950,000원" },
                  {
                    time: "120분",
                    freq: "주 3회",
                    standard: "880,000원",
                    advanced: "1,040,000원",
                    master: "1,190,000원",
                  },
                ]}
                selectedRow={selectedRow}
                onRowClick={handleRowClick}
                prefix="sen-online"
              />
            </div>
          </div>
        </section>
      </div>
    </div>
  )
}

interface PriceTableProps {
  isActive: boolean
  data: Array<{
    time: string
    freq: string
    standard: string
    advanced: string
    master: string
  }>
  selectedRow: string | null
  onRowClick: (rowId: string) => void
  prefix: string
}

function PriceTable({ isActive, data, selectedRow, onRowClick, prefix }: PriceTableProps) {
  if (!isActive) return null

  return (
    <div className="animate-fade-in overflow-x-auto rounded-xl shadow-lg">
      <table className="w-full border-collapse">
        <thead>
          <tr className="bg-gradient-to-r from-indigo-600 to-purple-600 text-white">
            <th className="p-3 sm:p-4 text-center text-xs sm:text-base font-semibold">시간</th>
            <th className="p-3 sm:p-4 text-center text-xs sm:text-base font-semibold">횟수/주</th>
            <th className="p-3 sm:p-4 text-center text-xs sm:text-base font-semibold">Standard</th>
            <th className="p-3 sm:p-4 text-center text-xs sm:text-base font-semibold">Advanced</th>
            <th className="p-3 sm:p-4 text-center text-xs sm:text-base font-semibold">Master</th>
          </tr>
        </thead>
        <tbody className="bg-white">
          {data.map((row, idx) => {
            const rowId = `${prefix}-${idx}`
            const isSelected = selectedRow === rowId
            return (
              <tr
                key={idx}
                onClick={() => onRowClick(rowId)}
                className={`border-b border-slate-200 cursor-pointer transition-all duration-200 ${
                  isSelected
                    ? "bg-indigo-100 border-l-4 border-l-indigo-600"
                    : "hover:bg-indigo-50/50 even:bg-slate-50/50"
                }`}
              >
                <td className="p-3 sm:p-4 text-center text-sm sm:text-base">{row.time}</td>
                <td className="p-3 sm:p-4 text-center text-sm sm:text-base">{row.freq}</td>
                <td className="p-3 sm:p-4 text-center text-sm sm:text-base font-bold text-indigo-600">
                  {row.standard}
                </td>
                <td className="p-3 sm:p-4 text-center text-sm sm:text-base font-bold text-indigo-600">
                  {row.advanced}
                </td>
                <td className="p-3 sm:p-4 text-center text-sm sm:text-base font-bold text-indigo-600">{row.master}</td>
              </tr>
            )
          })}
        </tbody>
      </table>
    </div>
  )
}
