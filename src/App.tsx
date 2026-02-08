import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Login from './pages/login'
import Register from './pages/register'

function App() {
  return (
    <div className="relative min-h-screen overflow-hidden bg-neutral-950">
      <div className="absolute left-[8%] top-[12%] h-28 w-36 rotate-[-15deg] border border-red-500 bg-red-500/5 shadow-[0_0_15px_#ff2a2a] [clip-path:polygon(50%_0%,0%_100%,100%_100%)]" />
      <div className="absolute right-[12%] top-[20%] h-24 w-32 rotate-[25deg] border border-red-500 bg-red-500/5 shadow-[0_0_15px_#ff2a2a] [clip-path:polygon(50%_0%,0%_100%,100%_100%)]" />
      <div className="absolute bottom-[22%] left-[18%] h-28 w-36 rotate-[45deg] border border-red-500 bg-red-500/5 shadow-[0_0_15px_#ff2a2a] [clip-path:polygon(50%_0%,0%_100%,100%_100%)]" />
      <div className="absolute bottom-[28%] right-[22%] h-20 w-28 rotate-[-30deg] border border-red-500 bg-red-500/5 shadow-[0_0_15px_#ff2a2a] [clip-path:polygon(50%_0%,0%_100%,100%_100%)]" />
      <div className="absolute left-[48%] top-[6%] h-16 w-24 rotate-[10deg] border border-red-500 bg-red-500/5 shadow-[0_0_15px_#ff2a2a] [clip-path:polygon(50%_0%,0%_100%,100%_100%)]" />
      <div className="absolute right-[6%] bottom-[35%] h-20 w-28 rotate-[55deg] border border-red-500 bg-red-500/5 shadow-[0_0_15px_#ff2a2a] [clip-path:polygon(50%_0%,0%_100%,100%_100%)]" />
      <div className="absolute left-[65%] bottom-[15%] h-20 w-32 rotate-[-20deg] border border-red-500 bg-red-500/5 shadow-[0_0_15px_#ff2a2a] [clip-path:polygon(50%_0%,0%_100%,100%_100%)]" />

      <div className="absolute left-[4%] top-[38%] h-24 w-32 -skew-x-12 skew-y-3 border border-red-500 bg-red-500/5 shadow-[0_0_15px_#ff2a2a]" />
      <div className="absolute right-[8%] bottom-[12%] h-28 w-36 skew-x-6 skew-y-6 border border-red-500 bg-red-500/5 shadow-[0_0_15px_#ff2a2a]" />
      <div className="absolute left-[28%] bottom-[8%] h-20 w-40 skew-x-[-15deg] border border-red-500 bg-red-500/5 shadow-[0_0_15px_#ff2a2a]" />
      <div className="absolute right-[28%] top-[42%] h-32 w-24 skew-y-12 border border-red-500 bg-red-500/5 shadow-[0_0_15px_#ff2a2a]" />
      <div className="absolute left-[55%] top-[14%] h-20 w-36 skew-x-6 -skew-y-3 border border-red-500 bg-red-500/5 shadow-[0_0_15px_#ff2a2a]" />
      <div className="absolute left-[35%] top-[65%] h-20 w-28 skew-x-[-8deg] skew-y-8 border border-red-500 bg-red-500/5 shadow-[0_0_15px_#ff2a2a]" />

      <div className="absolute left-0 top-[18%] h-0.5 w-60 rotate-[-25deg] animate-pulse bg-gradient-to-r from-transparent via-red-500 to-transparent shadow-[0_0_20px_#ff2a2a]" />
      <div className="absolute right-0 top-[32%] h-0.5 w-72 rotate-[15deg] animate-pulse bg-gradient-to-r from-transparent via-red-500 to-transparent shadow-[0_0_20px_#ff2a2a]" />
      <div className="absolute left-[18%] bottom-[22%] h-0.5 w-72 rotate-[40deg] animate-pulse bg-gradient-to-r from-transparent via-red-500 to-transparent shadow-[0_0_20px_#ff2a2a]" />
      <div className="absolute right-[12%] bottom-[38%] h-0.5 w-56 rotate-[-35deg] animate-pulse bg-gradient-to-r from-transparent via-red-500 to-transparent shadow-[0_0_20px_#ff2a2a]" />
      <div className="absolute left-[38%] top-[58%] h-0.5 w-80 rotate-[5deg] animate-pulse bg-gradient-to-r from-transparent via-red-500 to-transparent shadow-[0_0_20px_#ff2a2a]" />
      <div className="absolute right-[38%] top-[68%] h-0.5 w-44 rotate-[-45deg] animate-pulse bg-gradient-to-r from-transparent via-red-500 to-transparent shadow-[0_0_20px_#ff2a2a]" />
      <div className="absolute left-[12%] top-[48%] h-0.5 w-52 rotate-[-58deg] animate-pulse bg-gradient-to-r from-transparent via-red-500 to-transparent shadow-[0_0_20px_#ff2a2a]" />
      <div className="absolute right-[22%] top-[8%] h-0.5 w-40 rotate-[38deg] animate-pulse bg-gradient-to-r from-transparent via-red-500 to-transparent shadow-[0_0_20px_#ff2a2a]" />
      <div className="absolute left-[70%] bottom-[45%] h-0.5 w-64 rotate-[70deg] animate-pulse bg-gradient-to-r from-transparent via-red-500 to-transparent shadow-[0_0_20px_#ff2a2a]" />

      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Login />} />
          <Route path="/register" element={<Register />} />
        </Routes>
      </BrowserRouter>
    </div>
  )
}

export default App
