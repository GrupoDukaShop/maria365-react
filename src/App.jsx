import { useState, useEffect, useRef } from 'react'
import { Analytics } from '@vercel/analytics/react'
import './index.css'

function fbq(...args) {
  if (typeof window.fbq === 'function') window.fbq(...args)
}

function QuizOpt({ emoji, text, onClick }) {
  return (
    <div
      className="quiz-opt flex items-center gap-4 border border-gray-200 rounded-xl px-4 py-3"
      onClick={onClick}
    >
      <span className="text-2xl">{emoji}</span>
      <span className="text-base text-gray-800">{text}</span>
    </div>
  )
}

function BuyBtn({ onClick }) {
  return (
    <div className="flex flex-col gap-2">
      <button
        onClick={onClick}
        className="btn-pulse-green w-full bg-green-500 hover:bg-green-600 text-white font-bold py-5 rounded-xl text-base transition-colors"
      >
        EU QUERO MARIA COMIGO!
      </button>
      <p className="text-center text-sm">
        <span className="text-red-500"><s>De R$97</s></span>
        <span className="text-green-700 font-bold ml-1"> por apenas R$37,00 ou 8x de R$5,38</span>
      </p>
    </div>
  )
}

function Carousel({ images }) {
  const [idx, setIdx] = useState(0)
  const timerRef = useRef(null)

  useEffect(() => {
    timerRef.current = setInterval(() => {
      setIdx(prev => (prev + 1) % images.length)
    }, 3500)
    return () => clearInterval(timerRef.current)
  }, [images.length])

  function goTo(i) {
    setIdx(i)
    clearInterval(timerRef.current)
    timerRef.current = setInterval(() => {
      setIdx(prev => (prev + 1) % images.length)
    }, 3500)
  }

  return (
    <div className="relative overflow-hidden rounded-2xl">
      <div className="carousel-track" style={{ transform: `translateX(-${idx * 100}%)` }}>
        {images.map((src, i) => (
          <div key={i} className="carousel-slide px-1">
            <img src={src} alt="" className="w-full rounded-xl" />
          </div>
        ))}
      </div>
      <div className="flex justify-center gap-1.5 mt-3">
        {images.map((_, i) => (
          <button
            key={i}
            onClick={() => goTo(i)}
            className={`w-2 h-2 rounded-full transition-colors ${i === idx ? 'bg-sky-500' : 'bg-gray-300'}`}
          />
        ))}
      </div>
    </div>
  )
}

function LoadingStep({ onDone }) {
  const [pct, setPct] = useState(0)
  const [done, setDone] = useState(false)

  useEffect(() => {
    let p = 0
    const iv = setInterval(() => {
      p = Math.min(100, p + Math.random() * 7 + 2)
      setPct(Math.floor(p))
      if (p >= 100) { clearInterval(iv); setDone(true) }
    }, 350)
    return () => clearInterval(iv)
  }, [])

  return (
    <div className="step-enter flex flex-col gap-6 text-center">
      <h1 className="text-lg font-semibold text-gray-900">Gerando seu Devocional 🙏❤️</h1>
      <div className="w-full max-h-72 rounded-2xl overflow-hidden border border-sky-100">
        <img src="capa2.jpg" alt="Devocional" className="w-full h-full object-cover" />
      </div>
      <div className="flex flex-col gap-1.5">
        <div className="w-full bg-gray-200 rounded-full h-3">
          <div
            className="bg-sky-500 h-3 rounded-full transition-all duration-300"
            style={{ width: pct + '%' }}
          />
        </div>
        <span className="text-sm text-gray-500">{pct}%</span>
      </div>
      {done && (
        <button
          onClick={onDone}
          className="btn-pulse-blue w-full bg-sky-500 hover:bg-sky-600 text-white font-bold py-4 rounded-xl text-base transition-colors"
        >
          CONTINUAR
        </button>
      )}
    </div>
  )
}

const PROGRESS = [0, 10, 20, 30, 40, 50, 80, 90, 95, 100, 100]

export default function App() {
  const [step, setStep] = useState(0)
  const [nome, setNome] = useState('')
  const [nomeInput, setNomeInput] = useState('')
  const [preceInput, setPreceInput] = useState('')

  useEffect(() => { window.scrollTo(0, 0) }, [step])

  const next = () => setStep(s => Math.min(s + 1, PROGRESS.length - 1))
  const back = () => setStep(s => Math.max(s - 1, 0))

  function submitNome() {
    const v = nomeInput.trim()
    if (!v) return
    setNome(v)
    next()
  }

  function submitPrece() {
    if (!preceInput.trim()) return
    next()
  }

  function checkout() {
    fbq('track', 'InitiateCheckout', { value: 37.00, currency: 'BRL' })
    setTimeout(() => {
      window.location.href = 'https://pay.lowify.com.br/checkout.php?product_id=d2naGz'
    }, 300)
  }

  const showHeader   = step >= 1 && step <= 9
  const showProgress = step >= 1
  const pct          = PROGRESS[step] ?? 0

  function renderStep() {
    switch (step) {

      case 0: return (
        <div className="step-enter flex flex-col items-center gap-6 text-center">
          <p className="text-sky-600 font-bold text-lg tracking-wide">ISSO NÃO É POR ACASO...</p>
          <p className="text-gray-700 text-base">
            Se você chegou até aqui, é porque <strong>ELA TE CHAMOU</strong> ❤️ 🙏🏻
          </p>
          <div className="w-52 h-64 rounded-2xl overflow-hidden border border-sky-100 shadow-sm">
            <img src="capa.jpg" alt="Capa" className="w-full h-full object-cover" />
          </div>
          <p className="text-sky-700 font-bold text-base">
            Mas agora... VOCÊ VAI TER CORAGEM DE DIZER "SIM"?
          </p>
          <button onClick={next} className="btn-pulse-blue w-full bg-sky-500 hover:bg-sky-600 text-white font-bold py-4 rounded-xl text-base transition-colors">
            INICIAR JORNADA
          </button>
          <p className="text-gray-500 text-sm leading-relaxed">
            📜 Responda algumas perguntas rápidas... E receba um Devocional feito para você. Com oração, direção e fé.
          </p>
        </div>
      )

      case 1: return (
        <div className="step-enter flex flex-col gap-6">
          <div className="text-center">
            <h1 className="text-lg font-semibold text-gray-900 leading-snug">
              Gostaria de deixar seu nome para que o incluamos em nosso Livro de Orações?
            </h1>
            <p className="mt-3 text-sm text-gray-600 leading-relaxed">
              Com grande alegria, levaremos seu nome ao altar em nossas preces diárias.
              Ao registrá-lo aqui, unimos sua intenção à nossa comunidade de fé, confiando
              tudo ao Coração Misericordioso de Jesus e à intercessão de Nossa Senhora. 🙏🌹
            </p>
          </div>
          <div className="flex flex-col gap-3">
            <label className="flex items-center gap-3 border border-gray-300 rounded-xl px-4 py-3 focus-within:border-sky-500 transition-colors">
              <svg className="text-gray-400 w-5 h-5 shrink-0" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
              </svg>
              <input
                autoFocus
                type="text"
                placeholder="Digite seu nome aqui"
                value={nomeInput}
                onChange={e => setNomeInput(e.target.value)}
                onKeyDown={e => e.key === 'Enter' && submitNome()}
                className="flex-1 outline-none text-gray-900 placeholder-gray-400 bg-transparent"
              />
            </label>
            <button onClick={submitNome} className="w-full bg-sky-500 hover:bg-sky-600 text-white font-bold py-4 rounded-xl text-base transition-colors">
              Enviar
            </button>
          </div>
        </div>
      )

      case 2: return (
        <div className="step-enter flex flex-col gap-6 text-center">
          <h1 className="text-lg font-semibold text-gray-900 leading-snug">
            <span className="text-sky-500 font-bold">{nome}</span>, é uma bênção contar com sua presença! 🙏
          </h1>
          <p className="text-base text-gray-700 leading-relaxed">
            Seu nome já foi cuidadosamente incluído em nosso Livro de Orações.
            Ele será lembrado com carinho e fé em cada dia, diante do altar do Senhor.
          </p>
          <button onClick={next} className="btn-pulse-blue w-full bg-sky-500 hover:bg-sky-600 text-white font-bold py-4 rounded-xl text-base transition-colors">
            CONTINUAR
          </button>
        </div>
      )

      case 3: return (
        <div className="step-enter flex flex-col gap-5">
          <h1 className="text-lg font-semibold text-gray-900 text-center leading-snug">
            Em quais áreas você deseja colocar seu coração neste Devocional?
          </h1>
          <div className="flex flex-col gap-3">
            {[
              ['💵', 'Minha vida financeira e profissional'],
              ['💓', 'Harmonia nos relacionamentos familiares'],
              ['🛐', 'Proteção e força espiritual'],
              ['🙏', 'Minha caminhada de fé'],
              ['💭', 'Outra intenção'],
            ].map(([e, t]) => <QuizOpt key={t} emoji={e} text={t} onClick={next} />)}
          </div>
        </div>
      )

      case 4: return (
        <div className="step-enter flex flex-col gap-5">
          <h1 className="text-lg font-semibold text-gray-900 text-center leading-snug">
            Como está o seu coração espiritual neste momento?
          </h1>
          <div className="flex flex-col gap-3">
            {[
              ['❤️‍🔥', 'Sinto que preciso de uma purificação interior'],
              ['🌿', 'Busco uma renovação espiritual'],
              ['🕊️', 'Estou em paz, mas desejo mais clareza e direção'],
              ['🛡️', 'Sinto necessidade de proteção e paz espiritual'],
              ['🙏', 'Quero fortalecer minha fé e minha comunhão com Deus'],
            ].map(([e, t]) => <QuizOpt key={t} emoji={e} text={t} onClick={next} />)}
          </div>
        </div>
      )

      case 5: return (
        <div className="step-enter flex flex-col gap-5">
          <h1 className="text-lg font-semibold text-gray-900 text-center leading-snug">
            Você sente que há algo em sua vida que, apesar de seus esforços, ainda não se resolve?
          </h1>
          <div className="flex flex-col gap-3">
            {[
              ['😟', 'Sim… Sinto que tudo está travado, e nada parece dar certo.'],
              ['😔', 'Sim… Algumas áreas da minha vida parecem estagnadas.'],
              ['🥰', 'Graças a Deus, sinto que tudo está fluindo bem no momento.'],
            ].map(([e, t]) => <QuizOpt key={t} emoji={e} text={t} onClick={next} />)}
          </div>
        </div>
      )

      case 6: return (
        <div className="step-enter flex flex-col gap-5">
          <div className="text-center">
            <h1 className="text-xl font-bold text-gray-900">Deus quer te abençoar hoje! ✨🙏</h1>
            <p className="mt-2 text-base text-gray-700 leading-relaxed">
              <span className="text-sky-500 font-bold">{nome}</span>, se você pudesse ver{' '}
              <strong className="text-sky-700">seu maior desejo realizado</strong>, o que pediria?
            </p>
          </div>
          <p className="text-sm text-gray-600 text-center leading-relaxed">
            Talvez seja <strong>uma cura</strong>, ou a <strong>restauração da sua família</strong>,
            a <strong>libertação de um vício</strong>, a <strong>prosperidade financeira</strong>,
            o reencontro com <strong>o amor verdadeiro</strong> ou, simplesmente,
            a <strong>paz no coração</strong>...
          </p>
          <div className="bg-sky-50 border border-sky-100 rounded-2xl p-4 text-center flex flex-col gap-2">
            <p className="text-sm text-gray-700 leading-relaxed">
              Declare com fé seu pedido abaixo. Nossa Senhora, cheia de graça e fonte de bênçãos,
              levará sua súplica até o coração de Jesus. Ela intercederá poderosamente por você! ❤️🌹
            </p>
            <p className="text-sm text-gray-600">
              Acredite: nada é impossível para Deus. Com este Devocional, Ele agirá com amor e poder em sua vida. 🙌
            </p>
          </div>
          <div className="flex flex-col gap-3">
            <label className="flex items-center gap-3 border border-gray-300 rounded-xl px-4 py-3 focus-within:border-sky-500 transition-colors">
              <svg className="text-gray-400 w-5 h-5 shrink-0" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
              </svg>
              <input
                autoFocus
                type="text"
                placeholder="Digite aqui sua prece..."
                value={preceInput}
                onChange={e => setPreceInput(e.target.value)}
                onKeyDown={e => e.key === 'Enter' && submitPrece()}
                className="flex-1 outline-none text-gray-900 placeholder-gray-400 bg-transparent"
              />
            </label>
            <button onClick={submitPrece} className="w-full bg-sky-500 hover:bg-sky-600 text-white font-bold py-4 rounded-xl text-base transition-colors">
              CONTINUAR
            </button>
          </div>
        </div>
      )

      case 7: return (
        <div className="step-enter flex flex-col gap-5">
          <h1 className="text-lg font-semibold text-gray-900 text-center leading-snug">
            Se você pudesse viver os ensinamentos de Jesus de forma prática no seu dia a dia
            com a intercessão de Nossa Senhora, isso seria valioso para você?
          </h1>
          <div className="flex flex-col gap-3">
            {[
              ['🙏', 'Sim, seria muito valioso para minha vida!'],
              ['🙌', 'Sim, acredito que seria útil sim.'],
              ['🤔', 'Talvez… depende de como isso se aplicaria.'],
            ].map(([e, t]) => <QuizOpt key={t} emoji={e} text={t} onClick={next} />)}
          </div>
          <p className="text-center text-sm font-semibold text-sky-600">
            Você está prestes a viver uma grande transformação espiritual! 🙏❤️
          </p>
        </div>
      )

      case 8: return <LoadingStep onDone={next} />

      case 9: return (
        <div className="step-enter flex flex-col gap-6 text-center">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">Parabéns!</h1>
            <p className="mt-2 text-sm text-gray-600 leading-relaxed">
              Tenho certeza de que o Criador está orgulhoso de você sentir essa vontade de
              mudança e principalmente de crescer espiritualmente com Jesus!
            </p>
          </div>
          <h2 className="text-base font-semibold text-gray-800">
            A mudança que Jesus fará na sua vida em 2025:
          </h2>
          <button onClick={next} className="w-full bg-sky-500 hover:bg-sky-600 text-white font-bold py-4 rounded-xl text-base transition-colors">
            CONTINUAR
          </button>
        </div>
      )

      case 10: return (
        <div className="step-enter flex flex-col gap-6 pb-6">
          <h1 className="text-lg font-bold text-center leading-snug">
            <span className="text-sky-600">Seu Devocional com Maria está pronto!</span>
            <strong> Veja abaixo 🙏</strong>
          </h1>

          <img src="img1.png" alt="" className="w-full rounded-xl" />

          <h2 className="text-lg font-semibold text-gray-900 text-center">
            O que está incluso em seu pacote devocional?
          </h2>

          <img src="img2.png" alt="" className="w-full rounded-xl" />
          <img src="img3.png" alt="" className="w-full rounded-xl" />

          <BuyBtn onClick={checkout} />

          <img src="img4.png" alt="" className="w-full rounded-xl" />
          <img src="img5.png" alt="" className="w-full rounded-xl" />

          <BuyBtn onClick={checkout} />

          <img src="img6.png" alt="" className="w-60 mx-auto rounded-xl block" />

          <div className="text-center">
            <h2 className="text-lg font-semibold text-gray-900">Nosso Devocional é confiável?</h2>
            <p className="text-sm text-gray-600 mt-1">
              SIMM! 100% aqui estão algumas avaliações das pessoas que já adquiriram! 👇
            </p>
          </div>

          <Carousel images={['img7.png','img8.png','img9.png','img10.png','img11.png','img12.png']} />

          <BuyBtn onClick={checkout} />

          <div className="text-center">
            <h2 className="text-lg font-semibold text-gray-900">Tem Garantia?</h2>
            <p className="text-sm text-gray-600 mt-1">
              SIM! Estamos tão confiantes que o nosso Devocional te ajudará que garantimos
              um reembolso total no prazo de 90 dias após a compra.
            </p>
          </div>

          <img src="img13.png" alt="" className="w-44 mx-auto rounded-xl block" />
        </div>
      )

      default: return null
    }
  }

  return (
    <div className="bg-gray-50 text-gray-950 antialiased min-h-screen flex justify-center">
      <div className="w-full max-w-lg bg-white min-h-screen flex flex-col shadow-sm">

        {showHeader && (
          <div className="px-4 pt-4 pb-2 border-b border-gray-100">
            <div className="flex items-center">
              <button onClick={back} className="w-7 text-gray-400 hover:text-gray-600">
                <svg fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
                </svg>
              </button>
              <div className="flex-1 flex justify-center">
                <span className="text-2xl select-none">🌹</span>
              </div>
              <div className="w-7" />
            </div>
          </div>
        )}

        {showProgress && (
          <div className="px-4 pt-3 pb-1">
            <div className="w-full bg-gray-200 rounded-full h-2.5">
              <div
                className="bg-sky-500 h-2.5 rounded-full transition-all duration-700"
                style={{ width: pct + '%' }}
              />
            </div>
          </div>
        )}

        <div className="flex-1 px-5 py-6 overflow-y-auto">
          {renderStep()}
        </div>

      </div>
      <Analytics />
    </div>
  )
}
