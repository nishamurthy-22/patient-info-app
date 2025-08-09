import React from "react";

const Label = ({ children }) => (
  <p className="text-sm text-gray-500">{children}</p>
);

const Value = ({ children }) => (
  <p className="font-semibold text-gray-900">{children}</p>
);

export default function App() {
  return (
    <div className="min-h-screen bg-gray-50 text-gray-900 font-inter">
      {/* Top bar */}
      <header className="sticky top-0 z-10 bg-white/90 backdrop-blur border-b">
        <div className="mx-auto max-w-6xl px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <button aria-label="Volver" className="h-9 w-9 grid place-items-center rounded-full hover:bg-gray-100">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 19l-7-7 7-7" />
              </svg>
            </button>
            <h1 className="text-2xl font-semibold tracking-tight">Información paciente</h1>
          </div>

          <button className="inline-flex items-center gap-2 rounded-xl border px-4 py-2 text-sm font-medium hover:bg-gray-50">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2"
                d="M15.232 5.232l3.536 3.536M9 11l6-6m-7 13h10M5 7h5" />
            </svg>
            Editar información
          </button>
        </div>
      </header>

      <main className="mx-auto max-w-6xl px-4 py-6 space-y-6">
        {/* Header card */}
        <section className="rounded-2xl border bg-white p-5 sm:p-6 shadow-sm">
          <div className="grid grid-cols-1 sm:grid-cols-3 lg:grid-cols-4 gap-6 items-center">
            {/* Avatar */}
            <div className="flex items-center gap-4">
              <img
                src="https://i.pravatar.cc/120?img=12"
                alt="Foto del paciente"
                className="h-20 w-20 rounded-full object-cover ring-2 ring-gray-200"
              />
              <div className="sm:hidden">
                <Label>Nombre paciente</Label>
                <Value>Franco Maldonado Park</Value>
                <Label className="mt-2">Email</Label>
                <a href="mailto:franco.malsd@gmail.com" className="font-medium text-gray-900">
                  franco.malsd@gmail.com
                </a>
              </div>
            </div>

            {/* Name + Email (desktop) */}
            <div className="hidden sm:block">
              <Label>Nombre paciente</Label>
              <Value>Franco Maldonado Park</Value>
              <p className="mt-2 text-sm text-gray-500">Email</p>
              <a href="mailto:franco.malsd@gmail.com" className="font-medium text-gray-900">
                franco.malsd@gmail.com
              </a>
            </div>

            {/* Age + Phone + DNI */}
            <div className="grid grid-cols-2 gap-x-6 gap-y-3">
              <div><Label>Edad</Label><Value>25 años</Value></div>
              <div>
                <Label>Estado</Label>
                <span className="inline-flex items-center rounded-lg bg-indigo-50 px-2.5 py-1 text-xs font-semibold text-indigo-700 ring-1 ring-inset ring-indigo-100">
                  Atendido
                </span>
              </div>
              <div><Label>Celular</Label><Value>+51 936 248 087</Value></div>
              <div><Label>DNI</Label><Value>72458785</Value></div>
            </div>

            {/* Sex + Civil state */}
            <div className="grid grid-cols-2 gap-x-6 gap-y-3">
              <div><Label>Sexo</Label><Value>Masculino</Value></div>
              <div><Label>Estado civil</Label><Value>Soltero</Value></div>
            </div>
          </div>
        </section>

        {/* Vitals row */}
        <section className="rounded-2xl border bg-white p-5 sm:p-6 shadow-sm">
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-6">
            <div>
              <Label>Datos vitales</Label>
              <div className="mt-3 space-y-3">
                <div><Label>Peso</Label><Value>79 Kg</Value></div>
              </div>
            </div>
            <div className="pt-6 sm:pt-0">
              <div><Label>Altura</Label><Value>1.75 m</Value></div>
            </div>
            <div className="col-span-2 sm:col-span-1">
              <Label>Alergias</Label><Value>Ninguno</Value>
            </div>
            <div className="col-span-2 sm:col-span-1">
              <Label>Pre existencias Medicas</Label><Value>Migraña, Asmático</Value>
            </div>
          </div>
        </section>

        {/* Tabs (static look) */}
        <section className="rounded-2xl border bg-white p-0 shadow-sm">
          <div className="px-6 pt-4">
            <div className="flex gap-8 border-b">
              <button className="relative pb-3 text-sm font-medium text-gray-900">
                Resumen clínico
                <span className="absolute -bottom-[1px] left-0 right-0 h-0.5 bg-indigo-600"></span>
              </button>
              <button className="pb-3 text-sm font-medium text-gray-500 hover:text-gray-700">
                Historial de Pre consultas
              </button>
            </div>
          </div>

          <div className="px-6 pb-6 pt-4">
            <p className="text-sm text-gray-600">Resumen clínico de las ultimas 3 pre-consultas.</p>

            <div className="grid md:grid-cols-3 gap-5 mt-5">
              {/* Antecedentes */}
              <div className="rounded-xl border p-4">
                <p className="font-semibold mb-2">Antecedentes</p>
                <ul className="list-disc pl-5 text-sm leading-6 text-gray-700 space-y-1">
                  <li>Diabetes tipo 2 diagnosticada en 2020</li>
                  <li>Asma leve desde la infancia</li>
                  <li>Cirugía de menisco (2022)</li>
                  <li>Alérgico a mariscos (Reacción: dificultad respiratoria)</li>
                  <li>Fumador social, no consume alcohol</li>
                </ul>

                <p className="font-semibold mt-4 mb-2">Antecedentes familiares</p>
                <ul className="list-disc pl-5 text-sm leading-6 text-gray-700 space-y-1">
                  <li>Padre con hipertensión y cáncer de próstata</li>
                  <li>Hermano con asma</li>
                </ul>
              </div>

              {/* Medicación / Notas */}
              <div className="rounded-xl border p-4">
                <p className="font-semibold mb-2">Medicación Actual</p>
                <ul className="list-disc pl-5 text-sm leading-6 text-gray-700 space-y-1">
                  <li>Metformina 850mg, 1 tableta cada 12h</li>
                  <li>Salbutamol inhalador, 1 puff en caso de crisis</li>
                  <li>Loperamida 2mg, solo si diarrea</li>
                </ul>

                <p className="font-semibold mt-4 mb-2">Notas/Alertas Clínicas</p>
                <ul className="list-disc pl-5 text-sm leading-6 text-gray-700 space-y-1">
                  <li>Alergia SEVERA a mariscos. Llevar siempre identificación.</li>
                  <li>Priorizar control glucémico.</li>
                  <li>Chequear función pulmonar en controles anuales.</li>
                </ul>
              </div>

              {/* Resultados */}
              <div className="rounded-xl border p-4">
                <p className="font-semibold mb-2">Resultados recientes</p>
                <ul className="list-disc pl-5 text-sm leading-6 text-gray-700 space-y-1">
                  <li>HbA1c: 6.8% (20/06/2025)</li>
                  <li>Función pulmonar: leve obstrucción (12/05/2025)</li>
                  <li>Perfil lipídico: Colesterol total 185 mg/dL (20/06/2025)</li>
                  <li>Electrocardiograma: Normal (15/06/2025)</li>
                </ul>
              </div>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}
