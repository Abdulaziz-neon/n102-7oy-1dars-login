function Register() {
  const inputClass =
    'w-full rounded-lg border border-neutral-700 bg-neutral-800 px-4 py-3 text-white outline-none placeholder:text-neutral-500 focus:border-red-500 focus:ring-2 focus:ring-red-500/30'

  return (
    <div className="relative z-10 flex min-h-screen items-center justify-center p-5">
      <div className="w-full max-w-md rounded-2xl border border-red-500/50 bg-neutral-900/95 p-8 shadow-[0_0_40px_rgba(255,42,42,0.25)] backdrop-blur-sm">
        <h1 className="mb-6 text-center text-2xl font-bold text-white">
          Ro&apos;yxatdan o&apos;tish
        </h1>
        <form className="flex flex-col gap-4">
          <input type="text" placeholder="Ism" required className={inputClass} />
          <input
            type="text"
            placeholder="Familiya"
            required
            className={inputClass}
          />
          <input
            type="text"
            placeholder="Jinsi"
            required
            className={inputClass}
          />
          <input
            type="tel"
            placeholder="Telefon raqam"
            required
            className={inputClass}
          />
          <button
            type="submit"
            className="mt-2 rounded-lg bg-red-600 px-4 py-3 font-semibold text-white transition hover:bg-red-500"
          >
            Yuborish
          </button>
        </form>
      </div>
    </div>
  )
}

export default Register
