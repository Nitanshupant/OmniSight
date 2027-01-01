import { Link } from 'react-router-dom'
import hero from '../assets/hero.jpg'

export default function Hero() {
  return (
    <section className="relative overflow-hidden rounded-2xl bg-[#050a10] md:min-h-[520px]">
      <img src={hero} alt="Hooded analyst inspecting a security audit screen"
        className="block w-full object-cover object-right md:absolute md:inset-0 md:h-full" />
      <div className="absolute inset-0 hidden bg-gradient-to-r from-black/90 via-black/60 via-35% to-transparent to-60% md:block" />
      <div className="relative max-w-md p-6 md:p-10">
        <p className="text-sm text-accent">Your website has secrets, we find them</p>
        <h1 className="my-4 text-4xl font-bold leading-tight md:text-5xl">
          Where blind spots become <span className="text-accent">insight.</span>
        </h1>
        <p className="text-muted">
          A passive reconnaissance and threat rating tool. AI analyses Shodan and WHOIS data,
          rates the threat and shows what to fix first.
        </p>
        <Link to="/dashboard" className="mt-6 inline-block rounded-lg border border-accent px-5 py-3 font-bold text-accent hover:bg-accent/10">
          Analyze domain
        </Link>
      </div>
    </section>
  )
}
