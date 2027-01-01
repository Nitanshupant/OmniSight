import Hero from '../components/Hero.jsx'
import Card from '../components/Card.jsx'
import recon from '../assets/recon.jpg'
import ai from '../assets/ai.jpg'
import rating from '../assets/rating.jpg'
import data from '../assets/data.jpg'
import remediation from '../assets/remediation.jpg'
import history from '../assets/history.jpg'

const features = [
  { image: recon, title: 'Passive reconnaissance', text: 'Gathers WHOIS and Shodan data without probing the target.' },
  { image: ai, title: 'AI threat summary', text: 'Explains the biggest concern in plain English.' },
  { image: rating, title: 'Threat rating', text: 'Scores each domain from 0 to 100.' },
  { image: data, title: 'Data gathered', text: 'DNS, subdomains, ports, TLS, headers and software.' },
  { image: remediation, title: 'Guided remediation', text: 'Ordered fixes with copyable snippets.' },
  { image: history, title: 'Scan history', text: 'Return to important domains quickly.' },
]

export default function Home() {
  return (
    <>
      <Hero />
      <h2 className="mb-6 mt-14 text-center text-3xl font-semibold">What OmniSight does</h2>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {features.map((feature) => (
          <Card key={feature.title} {...feature} />
        ))}
      </div>
    </>
  )
}
