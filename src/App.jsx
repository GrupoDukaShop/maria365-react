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
        I WANT MARY WITH ME!
      </button>
      <p className="text-center text-sm">
        <span className="text-red-500"><s>Was $97</s></span>
        <span className="text-green-700 font-bold ml-1"> now just $37.00 or 4 payments of $9.25</span>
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
      <h1 className="text-lg font-semibold text-gray-900">Generating your Devotional 🙏❤️</h1>
      <div className="w-full max-h-72 rounded-2xl overflow-hidden border border-sky-100">
        <img src="capa2.jpg" alt="Devotional" className="w-full h-full object-cover" />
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
          CONTINUE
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
    fbq('track', 'InitiateCheckout', { value: 37.00, currency: 'USD' })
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
          <p className="text-sky-600 font-bold text-lg tracking-wide">THIS IS NOT BY CHANCE...</p>
          <p className="text-gray-700 text-base">
            If you've made it here, it's because <strong>SHE CALLED YOU</strong> ❤️ 🙏
          </p>
          <div className="w-52 h-64 rounded-2xl overflow-hidden border border-sky-100 shadow-sm">
            <img src="capa.jpg" alt="Cover" className="w-full h-full object-cover" />
          </div>
          <p className="text-sky-700 font-bold text-base">
            But now... DO YOU HAVE THE COURAGE TO SAY "YES"?
          </p>
          <button onClick={next} className="btn-pulse-blue w-full bg-sky-500 hover:bg-sky-600 text-white font-bold py-4 rounded-xl text-base transition-colors">
            START THE JOURNEY
          </button>
          <p className="text-gray-500 text-sm leading-relaxed">
            📜 Answer a few quick questions... and receive a Devotional made just for you. With prayer, guidance, and faith.
          </p>
        </div>
      )

      case 1: return (
        <div className="step-enter flex flex-col gap-6">
          <div className="text-center">
            <h1 className="text-lg font-semibold text-gray-900 leading-snug">
              Would you like to leave your name so we can include it in our Prayer Book?
            </h1>
            <p className="mt-3 text-sm text-gray-600 leading-relaxed">
              With great joy, we'll carry your name to the altar in our daily prayers.
              By registering it here, you join your intention to our community of faith, entrusting
              everything to the Merciful Heart of Jesus and the intercession of Our Lady. 🙏🌹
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
                placeholder="Type your name here"
                value={nomeInput}
                onChange={e => setNomeInput(e.target.value)}
                onKeyDown={e => e.key === 'Enter' && submitNome()}
                className="flex-1 outline-none text-gray-900 placeholder-gray-400 bg-transparent"
              />
            </label>
            <button onClick={submitNome} className="w-full bg-sky-500 hover:bg-sky-600 text-white font-bold py-4 rounded-xl text-base transition-colors">
              Submit
            </button>
          </div>
        </div>
      )

      case 2: return (
        <div className="step-enter flex flex-col gap-6 text-center">
          <h1 className="text-lg font-semibold text-gray-900 leading-snug">
            <span className="text-sky-500 font-bold">{nome}</span>, it's a blessing to have you with us! 🙏
          </h1>
          <p className="text-base text-gray-700 leading-relaxed">
            Your name has already been carefully added to our Prayer Book.
            It will be lovingly remembered in faith, every day, before the altar of the Lord.
          </p>
          <button onClick={next} className="btn-pulse-blue w-full bg-sky-500 hover:bg-sky-600 text-white font-bold py-4 rounded-xl text-base transition-colors">
            CONTINUE
          </button>
        </div>
      )

      case 3: return (
        <div className="step-enter flex flex-col gap-5">
          <h1 className="text-lg font-semibold text-gray-900 text-center leading-snug">
            Which areas of your life would you like to put your heart into with this Devotional?
          </h1>
          <div className="flex flex-col gap-3">
            {[
              ['💵', 'My financial and professional life'],
              ['💓', 'Harmony in my family relationships'],
              ['🛐', 'Spiritual protection and strength'],
              ['🙏', 'My walk of faith'],
              ['💭', 'Another intention'],
            ].map(([e, t]) => <QuizOpt key={t} emoji={e} text={t} onClick={next} />)}
          </div>
        </div>
      )

      case 4: return (
        <div className="step-enter flex flex-col gap-5">
          <h1 className="text-lg font-semibold text-gray-900 text-center leading-snug">
            How is your spiritual heart right now?
          </h1>
          <div className="flex flex-col gap-3">
            {[
              ['❤️‍🔥', 'I feel I need inner purification'],
              ['🌿', 'I am seeking spiritual renewal'],
              ['🕊️', 'I am at peace, but I want more clarity and direction'],
              ['🛡️', 'I feel I need protection and spiritual peace'],
              ['🙏', 'I want to strengthen my faith and my communion with God'],
            ].map(([e, t]) => <QuizOpt key={t} emoji={e} text={t} onClick={next} />)}
          </div>
        </div>
      )

      case 5: return (
        <div className="step-enter flex flex-col gap-5">
          <h1 className="text-lg font-semibold text-gray-900 text-center leading-snug">
            Do you feel there's something in your life that, despite your efforts, still hasn't been resolved?
          </h1>
          <div className="flex flex-col gap-3">
            {[
              ['😟', 'Yes… I feel like everything is stuck, and nothing seems to work out.'],
              ['😔', 'Yes… Some areas of my life feel stagnant.'],
              ['🥰', 'Thank God, I feel like everything is flowing well right now.'],
            ].map(([e, t]) => <QuizOpt key={t} emoji={e} text={t} onClick={next} />)}
          </div>
        </div>
      )

      case 6: return (
        <div className="step-enter flex flex-col gap-5">
          <div className="text-center">
            <h1 className="text-xl font-bold text-gray-900">God wants to bless you today! ✨🙏</h1>
            <p className="mt-2 text-base text-gray-700 leading-relaxed">
              <span className="text-sky-500 font-bold">{nome}</span>, if you could see{' '}
              <strong className="text-sky-700">your greatest wish come true</strong>, what would you ask for?
            </p>
          </div>
          <p className="text-sm text-gray-600 text-center leading-relaxed">
            Maybe it's <strong>healing</strong>, or the <strong>restoration of your family</strong>,
            <strong> freedom from an addiction</strong>, <strong>financial prosperity</strong>,
            finding <strong>true love</strong> again, or simply,
            <strong> peace of heart</strong>...
          </p>
          <div className="bg-sky-50 border border-sky-100 rounded-2xl p-4 text-center flex flex-col gap-2">
            <p className="text-sm text-gray-700 leading-relaxed">
              Declare your request below in faith. Our Lady, full of grace and a source of blessings,
              will carry your prayer to the heart of Jesus. She will intercede powerfully for you! ❤️🌹
            </p>
            <p className="text-sm text-gray-600">
              Believe: nothing is impossible for God. With this Devotional, He will move with love and power in your life. 🙌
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
                placeholder="Type your prayer here..."
                value={preceInput}
                onChange={e => setPreceInput(e.target.value)}
                onKeyDown={e => e.key === 'Enter' && submitPrece()}
                className="flex-1 outline-none text-gray-900 placeholder-gray-400 bg-transparent"
              />
            </label>
            <button onClick={submitPrece} className="w-full bg-sky-500 hover:bg-sky-600 text-white font-bold py-4 rounded-xl text-base transition-colors">
              CONTINUE
            </button>
          </div>
        </div>
      )

      case 7: return (
        <div className="step-enter flex flex-col gap-5">
          <h1 className="text-lg font-semibold text-gray-900 text-center leading-snug">
            If you could live out the teachings of Jesus in a practical way in your daily life,
            with the intercession of Our Lady, would that be valuable to you?
          </h1>
          <div className="flex flex-col gap-3">
            {[
              ['🙏', 'Yes, it would be so valuable for my life!'],
              ['🙌', 'Yes, I believe it would be helpful.'],
              ['🤔', 'Maybe… it depends on how it would apply.'],
            ].map(([e, t]) => <QuizOpt key={t} emoji={e} text={t} onClick={next} />)}
          </div>
          <p className="text-center text-sm font-semibold text-sky-600">
            You're about to experience a major spiritual transformation! 🙏❤️
          </p>
        </div>
      )

      case 8: return <LoadingStep onDone={next} />

      case 9: return (
        <div className="step-enter flex flex-col gap-6 text-center">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">Congratulations!</h1>
            <p className="mt-2 text-sm text-gray-600 leading-relaxed">
              I'm certain the Creator is proud of you for wanting this change and,
              above all, for wanting to grow spiritually with Jesus!
            </p>
          </div>
          <h2 className="text-base font-semibold text-gray-800">
            The change Jesus will bring to your life this year:
          </h2>
          <button onClick={next} className="w-full bg-sky-500 hover:bg-sky-600 text-white font-bold py-4 rounded-xl text-base transition-colors">
            CONTINUE
          </button>
        </div>
      )

      case 10: return (
        <div className="step-enter flex flex-col gap-6 pb-6">
          <h1 className="text-lg font-bold text-center leading-snug">
            <span className="text-sky-600">Your Devotional with Mary is ready!</span>
            <strong> See it below 🙏</strong>
          </h1>

          <img src="img1.png" alt="" className="w-full rounded-xl" />

          <h2 className="text-lg font-semibold text-gray-900 text-center">
            What's included in your devotional package?
          </h2>

          <img src="img2.png" alt="" className="w-full rounded-xl" />
          <img src="img3.png" alt="" className="w-full rounded-xl" />

          <BuyBtn onClick={checkout} />

          <img src="img4.png" alt="" className="w-full rounded-xl" />
          <img src="img5.png" alt="" className="w-full rounded-xl" />

          <BuyBtn onClick={checkout} />

          <div className="text-center">
            <h2 className="text-lg font-semibold text-gray-900">Is our Devotional trustworthy?</h2>
            <p className="text-sm text-gray-600 mt-1">
              YES! 100%. Here are some reviews from people who've already gotten it! 👇
            </p>
          </div>

          <Carousel images={['img7.PNG','img8.PNG','img9.PNG','img10.PNG','img11.PNG','img12.PNG']} />

          <BuyBtn onClick={checkout} />

          <div className="text-center">
            <h2 className="text-lg font-semibold text-gray-900">Is there a guarantee?</h2>
            <p className="text-sm text-gray-600 mt-1">
              YES! We're so confident our Devotional will help you that we offer
              a full refund within 90 days of purchase.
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
