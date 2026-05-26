export default function FagroUCVPrototype() {
  return (
    <div className="min-h-screen bg-white text-zinc-800 font-sans">
      {/* HEADER */}
      <header className="fixed top-0 left-0 w-full bg-white/90 backdrop-blur-md border-b border-zinc-100 z-50">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div className="w-14 h-14 rounded-full bg-green-700 flex items-center justify-center text-white font-bold text-lg shadow-lg">
              F
            </div>
            <div>
              <h1 className="text-lg font-bold text-green-800 leading-tight">
                EGRESADOS FAGRO-UCV
              </h1>
              <p className="text-sm text-zinc-500">
                Facultad de Agronomía · Universidad Central de Venezuela
              </p>
            </div>
          </div>

          <nav className="hidden lg:flex items-center gap-8 text-sm font-medium">
            <a href="#" className="hover:text-green-700 transition">Inicio</a>
            <a href="#" className="hover:text-green-700 transition">Nosotros</a>
            <a href="#" className="hover:text-green-700 transition">Comunidad</a>
            <a href="#" className="hover:text-green-700 transition">Servicios</a>
            <a href="#" className="hover:text-green-700 transition">Actualidad</a>
            <a href="#" className="hover:text-green-700 transition">Miembros</a>
            <a href="#" className="hover:text-green-700 transition">Contacto</a>
          </nav>
        </div>
      </header>

      {/* HERO */}
      <section className="relative min-h-screen flex items-center overflow-hidden bg-gradient-to-br from-green-50 to-white pt-32">
        <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-green-100 rounded-full blur-3xl opacity-40"></div>

        <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-16 items-center relative z-10">
          <div>
            <div className="inline-flex items-center gap-2 bg-green-100 text-green-800 px-4 py-2 rounded-full text-sm font-medium mb-6">
              Plataforma Institucional de Egresados
            </div>

            <h2 className="text-5xl lg:text-7xl font-black leading-tight text-green-900 mb-8">
              Conectando generaciones FAGRO-UCV
            </h2>

            <p className="text-xl text-zinc-600 leading-relaxed mb-10 max-w-2xl">
              Una plataforma digital moderna para fortalecer la comunidad de egresados,
              impulsar el networking profesional y preservar la memoria institucional de
              la Facultad de Agronomía de la UCV.
            </p>

            <div className="flex flex-wrap gap-4">
              <button className="bg-green-700 hover:bg-green-800 transition text-white px-8 py-4 rounded-2xl font-semibold shadow-xl">
                Explorar Plataforma
              </button>

              <button className="border-2 border-green-700 text-green-700 hover:bg-green-700 hover:text-white transition px-8 py-4 rounded-2xl font-semibold">
                Portal de Miembros
              </button>
            </div>
          </div>

          <div className="relative">
            <div className="bg-white rounded-[40px] shadow-2xl p-8 border border-zinc-100">
              <div className="grid grid-cols-2 gap-6">

                <div className="bg-green-50 rounded-3xl p-6">
                  <div className="text-4xl font-black text-green-800 mb-2">5K+</div>
                  <p className="text-zinc-600">Egresados registrados</p>
                </div>

                <div className="bg-amber-50 rounded-3xl p-6">
                  <div className="text-4xl font-black text-amber-600 mb-2">35</div>
                  <p className="text-zinc-600">Países conectados</p>
                </div>

                <div className="col-span-2 bg-gradient-to-r from-green-700 to-green-600 rounded-3xl p-8 text-white">
                  <h3 className="text-2xl font-bold mb-4">Portal Privado de Miembros</h3>

                  <div className="grid grid-cols-2 gap-4 text-sm">
                    <div className="bg-white/10 rounded-2xl p-4">
                      Estado de cuenta
                    </div>
                    <div className="bg-white/10 rounded-2xl p-4">
                      Directorio profesional
                    </div>
                    <div className="bg-white/10 rounded-2xl p-4">
                      Memoria y cuenta
                    </div>
                    <div className="bg-white/10 rounded-2xl p-4">
                      Eventos privados
                    </div>
                  </div>
                </div>

              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECCIONES */}
      <section className="py-28 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center max-w-3xl mx-auto mb-20">
            <span className="text-green-700 font-semibold uppercase tracking-widest text-sm">
              Comunidad Global
            </span>

            <h3 className="text-5xl font-black text-green-900 mt-4 mb-6">
              Una plataforma diseñada para crecer
            </h3>

            <p className="text-xl text-zinc-600 leading-relaxed">
              El nuevo ecosistema digital FAGRO-UCV integrará servicios institucionales,
              networking profesional y herramientas de transparencia administrativa.
            </p>
          </div>

          <div className="grid lg:grid-cols-3 gap-8">

            <div className="bg-white rounded-[32px] border border-zinc-100 p-10 shadow-xl hover:-translate-y-2 transition duration-300">
              <div className="w-20 h-20 rounded-3xl bg-green-100 flex items-center justify-center text-4xl mb-8">
                🌎
              </div>

              <h4 className="text-3xl font-bold text-green-900 mb-5">
                Comunidad Internacional
              </h4>

              <p className="text-zinc-600 leading-relaxed text-lg">
                Directorio global de egresados con perfiles profesionales,
                geolocalización y oportunidades de networking.
              </p>
            </div>

            <div className="bg-white rounded-[32px] border border-zinc-100 p-10 shadow-xl hover:-translate-y-2 transition duration-300">
              <div className="w-20 h-20 rounded-3xl bg-amber-100 flex items-center justify-center text-4xl mb-8">
                📚
              </div>

              <h4 className="text-3xl font-bold text-green-900 mb-5">
                Memoria Histórica
              </h4>

              <p className="text-zinc-600 leading-relaxed text-lg">
                Archivo digital con publicaciones, investigaciones, fotografías y documentos históricos.
              </p>
            </div>

            <div className="bg-white rounded-[32px] border border-zinc-100 p-10 shadow-xl hover:-translate-y-2 transition duration-300">
              <div className="w-20 h-20 rounded-3xl bg-green-100 flex items-center justify-center text-4xl mb-8">
                💼
              </div>

              <h4 className="text-3xl font-bold text-green-900 mb-5">
                Servicios Profesionales
              </h4>

              <p className="text-zinc-600 leading-relaxed text-lg">
                Bolsa de empleo, mentorías, eventos académicos y oportunidades internacionales.
              </p>
            </div>

          </div>
        </div>
      </section>

      {/* DASHBOARD */}
      <section className="py-28 bg-zinc-50">
        <div className="max-w-7xl mx-auto px-6">

          <div className="text-center max-w-3xl mx-auto mb-20">
            <span className="text-green-700 font-semibold uppercase tracking-widest text-sm">
              Portal Privado
            </span>

            <h3 className="text-5xl font-black text-green-900 mt-4 mb-6">
              Experiencia exclusiva para miembros
            </h3>
          </div>

          <div className="bg-white rounded-[40px] overflow-hidden shadow-2xl border border-zinc-100">
            <div className="grid lg:grid-cols-[300px_1fr] min-h-[600px]">

              {/* SIDEBAR */}
              <div className="bg-green-900 text-white p-10">
                <div className="flex items-center gap-4 mb-12">
                  <div className="w-16 h-16 rounded-2xl bg-white/10 flex items-center justify-center text-2xl">
                    👤
                  </div>

                  <div>
                    <h4 className="font-bold text-lg">Miembro FAGRO</h4>
                    <p className="text-green-100 text-sm">Promoción 2014</p>
                  </div>
                </div>

                <div className="space-y-4 text-green-100">
                  <div className="bg-white/10 rounded-2xl px-5 py-4">Dashboard</div>
                  <div className="hover:bg-white/10 rounded-2xl px-5 py-4 transition">Perfil Personal</div>
                  <div className="hover:bg-white/10 rounded-2xl px-5 py-4 transition">Estado de Cuenta</div>
                  <div className="hover:bg-white/10 rounded-2xl px-5 py-4 transition">Directorio</div>
                  <div className="hover:bg-white/10 rounded-2xl px-5 py-4 transition">Memoria y Cuenta</div>
                  <div className="hover:bg-white/10 rounded-2xl px-5 py-4 transition">Eventos Privados</div>
                </div>
              </div>

              {/* CONTENT */}
              <div className="p-10 lg:p-14">
                <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6 mb-10">
                  <div>
                    <h4 className="text-4xl font-black text-green-900 mb-3">
                      Dashboard del Miembro
                    </h4>
                    <p className="text-zinc-600 text-lg">
                      Gestión institucional moderna y transparente.
                    </p>
                  </div>

                  <button className="bg-green-700 text-white px-6 py-4 rounded-2xl font-semibold shadow-lg">
                    Descargar Estado de Cuenta
                  </button>
                </div>

                <div className="grid md:grid-cols-2 xl:grid-cols-4 gap-6 mb-10">

                  <div className="bg-zinc-50 rounded-3xl p-8 border border-zinc-100">
                    <p className="text-zinc-500 mb-3">Membresía</p>
                    <div className="text-4xl font-black text-green-800">Activa</div>
                  </div>

                  <div className="bg-zinc-50 rounded-3xl p-8 border border-zinc-100">
                    <p className="text-zinc-500 mb-3">Aportes</p>
                    <div className="text-4xl font-black text-amber-600">$120</div>
                  </div>

                  <div className="bg-zinc-50 rounded-3xl p-8 border border-zinc-100">
                    <p className="text-zinc-500 mb-3">Eventos</p>
                    <div className="text-4xl font-black text-green-800">08</div>
                  </div>

                  <div className="bg-zinc-50 rounded-3xl p-8 border border-zinc-100">
                    <p className="text-zinc-500 mb-3">Documentos</p>
                    <div className="text-4xl font-black text-green-800">24</div>
                  </div>

                </div>

                <div className="bg-gradient-to-r from-green-700 to-green-600 rounded-[32px] p-10 text-white">
                  <h5 className="text-3xl font-bold mb-5">
                    Transparencia Institucional
                  </h5>

                  <p className="text-lg text-green-50 leading-relaxed max-w-3xl">
                    Los miembros podrán consultar balances, memoria y cuenta,
                    documentos administrativos y reportes institucionales desde
                    un entorno privado y seguro.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="bg-zinc-950 text-white py-24">
        <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-4 gap-14">

          <div>
            <div className="flex items-center gap-4 mb-6">
              <div className="w-14 h-14 rounded-full bg-green-700 flex items-center justify-center font-bold text-lg">
                F
              </div>

              <div>
                <h5 className="font-bold text-lg">FAGRO-UCV</h5>
                <p className="text-zinc-400 text-sm">Asociación de Egresados</p>
              </div>
            </div>

            <p className="text-zinc-400 leading-relaxed">
              Plataforma institucional diseñada para conectar generaciones,
              impulsar el conocimiento y fortalecer la comunidad FAGRO-UCV.
            </p>
          </div>

          <div>
            <h6 className="font-bold text-lg mb-6">Navegación</h6>
            <div className="space-y-3 text-zinc-400">
              <p>Inicio</p>
              <p>Nosotros</p>
              <p>Comunidad</p>
              <p>Servicios</p>
            </div>
          </div>

          <div>
            <h6 className="font-bold text-lg mb-6">Portal</h6>
            <div className="space-y-3 text-zinc-400">
              <p>Directorio</p>
              <p>Eventos</p>
              <p>Memoria Histórica</p>
              <p>Estado de Cuenta</p>
            </div>
          </div>

          <div>
            <h6 className="font-bold text-lg mb-6">Contacto</h6>
            <div className="space-y-3 text-zinc-400">
              <p>egresados@fagro.ucv.ve</p>
              <p>Maracay · Venezuela</p>
              <p>+58 412 0000000</p>
            </div>
          </div>

        </div>
      </footer>
    </div>
  )
}
