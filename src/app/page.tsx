
const directions = [
  {
    icon: "🎮",
    title: "Создание игр и приложений",
    age: "от 7 лет",
    color: "bg-[#9560F5]",
    text: "text-white",
  },
  {
    icon: "🐍",
    title: "Python для начинающих",
    age: "от 10 лет",
    color: "bg-[#C5F47B]",
    text: "text-[#172554]",
  },
  {
    icon: "🌐",
    title: "Веб-разработка",
    age: "от 12 лет",
    color: "bg-[#FFC34F]",
    text: "text-[#172554]",
  },
];

export default function Home() {
  return (
      <main className="min-h-screen bg-white text-[#172554]">
        {/* HEADER */}
        <header className="absolute left-0 top-0 z-10 w-full">
          <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-5">
            <a href="/" className="text-2xl font-extrabold text-white">
              CodeKids
            </a>

            <nav className="hidden items-center gap-8 text-sm font-medium text-white md:flex">
              <a href="#directions" className="transition hover:text-[#FFDF32]">
                Курсы
              </a>
              <a href="#about" className="transition hover:text-[#FFDF32]">
                О платформе
              </a>
              <a href="#pricing" className="transition hover:text-[#FFDF32]">
                Цены
              </a>
            </nav>

            <div className="flex items-center gap-4">
              <a href="/login" className="hidden text-sm text-white sm:block">
                Войти
              </a>
              <a
                  href="/register"
                  className="rounded-full bg-[#7045E8] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#6036D0]"
              >
                Начать обучение
              </a>
            </div>
          </div>
        </header>

        {/* HERO */}
        <section className="overflow-hidden rounded-b-[32px] bg-gradient-to-br from-[#142D70] via-[#193D91] to-[#3157B9]">
          <div className="mx-auto grid min-h-[570px] max-w-7xl items-center gap-10 px-6 pb-16 pt-32 md:grid-cols-2 md:pb-20">
            <div className="relative z-[1]">
              <h1 className="max-w-2xl text-4xl font-extrabold leading-tight tracking-tight text-white sm:text-5xl lg:text-6xl">
                Программирование —
                <span className="block text-[#FFDF32]">
                это просто!
              </span>
              </h1>

              <p className="mt-6 max-w-lg text-base leading-7 text-white/90 sm:text-lg">
                Интерактивные курсы, практические задания и проекты для детей от 6 лет.
              </p>

              <div className="mt-9 flex flex-wrap items-center gap-4">
                <a
                    href="#directions"
                    className="rounded-full bg-[#FFDF32] px-7 py-4 text-sm font-bold text-[#172554] shadow-lg transition hover:-translate-y-1 hover:bg-[#F5D000]"
                >
                  Начать бесплатно →
                </a>

                <a
                    href="#about"
                    className="flex items-center gap-3 text-sm font-medium text-white transition hover:text-[#FFDF32]"
                >
                <span className="flex h-11 w-11 items-center justify-center rounded-full border border-white/70">
                  ▶
                </span>
                  Смотреть видео
                </a>
              </div>
            </div>

            {/* Временная область для главной иллюстрации */}
            <div className="relative flex min-h-[340px] items-center justify-center md:min-h-[440px]">
              <div className="absolute right-8 top-8 text-5xl">🚀</div>
              <div className="absolute left-8 top-20 text-3xl text-[#FFDF32]">
                {"</>"}
              </div>
              <div className="absolute bottom-10 right-4 text-4xl">✨</div>

              <div className="relative flex h-[330px] w-full max-w-[440px] items-center justify-center rounded-[45%] bg-gradient-to-br from-[#5578D0] to-[#243F8B]">
                <div className="text-center">
                  <div className="text-8xl sm:text-9xl">👦🏻</div>
                  <div className="mt-[-10px] text-7xl">💻</div>
                  <p className="mt-4 text-sm font-medium text-white/80">
                    Будущий разработчик!
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* DIRECTIONS */}
        <section id="directions" className="bg-white px-6 py-12 md:py-16">
          <div className="mx-auto max-w-7xl">
            <div className="mb-7 flex items-center justify-between">
              <h2 className="text-2xl font-extrabold tracking-tight sm:text-3xl">
                Выберите направление
              </h2>

              <a
                  href="/courses"
                  className="text-sm font-semibold text-[#7045E8] transition hover:text-[#4F2BB5]"
              >
                Все курсы →
              </a>
            </div>

            <div className="grid gap-4 sm:grid-cols-2 md:grid-cols-3">
              {directions.map((direction) => (
                  <a
                      key={direction.title}
                      href="/courses"
                      className={`${direction.color} ${direction.text} group relative flex min-h-[190px] flex-col justify-between overflow-hidden rounded-[24px] p-6 transition duration-300 hover:-translate-y-1 hover:shadow-xl`}
                  >
                    <div>
                      <span className="text-4xl">{direction.icon}</span>
                      <h3 className="mt-4 max-w-[220px] text-lg font-extrabold leading-tight">
                        {direction.title}
                      </h3>
                      <p className="mt-2 text-sm opacity-80">{direction.age}</p>
                    </div>

                    <span className="absolute bottom-5 right-5 flex h-9 w-9 items-center justify-center rounded-full bg-white text-lg text-[#172554] transition group-hover:translate-x-1">
                  →
                </span>
                  </a>
              ))}
            </div>
          </div>
        </section>

        {/* ABOUT */}
        <section id="about" className="bg-[#F7F8FC] px-6 py-20">
          <div className="mx-auto max-w-7xl text-center">
            <h2 className="text-3xl font-extrabold sm:text-4xl">
              Учиться программированию интересно!
            </h2>
            <p className="mx-auto mt-5 max-w-2xl leading-7 text-[#64748B]">
              Ребёнок изучает новые технологии, выполняет практические задания
              и постепенно создаёт собственные проекты.
            </p>
          </div>
        </section>

        {/* PRICING PLACEHOLDER */}
        <section id="pricing" className="px-6 py-16 text-center">
          <h2 className="text-3xl font-extrabold">Начните обучение бесплатно</h2>
          <p className="mt-4 text-[#64748B]">
            Откройте для себя мир программирования вместе с CodeKids.
          </p>
          <a
              href="/register"
              className="mt-7 inline-block rounded-full bg-[#FFDF32] px-8 py-4 text-sm font-bold text-[#172554] transition hover:bg-[#F5D000]"
          >
            Начать бесплатно →
          </a>
        </section>

        {/* FOOTER */}
        <footer className="bg-[#142D70] px-6 py-8 text-center text-sm text-white/80">
          © 2026 CodeKids. Все права защищены.
        </footer>
      </main>
  );
}
