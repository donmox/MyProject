import aeroadCfr from './assets/aeroad-cfr.png'

const TARGET_DATE = new Date(2028, 8, 15) // September 15, 2028

function daysUntil(target: Date): number {
  const now = new Date()
  const startOfToday = new Date(now.getFullYear(), now.getMonth(), now.getDate())
  const msPerDay = 24 * 60 * 60 * 1000
  return Math.ceil((target.getTime() - startOfToday.getTime()) / msPerDay)
}

function App() {
  const days = daysUntil(TARGET_DATE)
  const targetLabel = TARGET_DATE.toLocaleDateString('en-US', {
    weekday: 'long',
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  })

  return (
    <div
      className="flex min-h-screen flex-col items-center justify-center gap-4 px-4 text-center font-bold text-black"
      style={{ backgroundColor: 'rgb(242, 242, 242)' }}
    >
      <img src={aeroadCfr} alt="Canyon Aeroad CFR" className="w-64 sm:w-80" />
      <h1 className="text-lg tracking-wide uppercase">RETIREMENT COUNTDOWN</h1>
      <p className="text-7xl tabular-nums sm:text-8xl">
        {days.toLocaleString()}
      </p>
      <p className="text-xl">
        {days === 1 ? 'day' : 'days'} until {targetLabel}
      </p>
    </div>
  )
}

export default App
