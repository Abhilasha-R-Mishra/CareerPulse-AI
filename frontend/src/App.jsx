import { useEffect, useState } from 'react'
import { Search, BriefcaseBusiness, MapPin, Clock3, Bookmark, Sparkles, Menu } from 'lucide-react'
import api from './services/api'

const demoJobs = [
  { title: 'Python Backend Developer', company_name: 'Example Technologies', location: 'Remote, India', posted: 'Today', tags: ['Python', 'Django', 'DRF'] },
  { title: 'Django Developer', company_name: 'Sample Software', location: 'Ahmedabad / Hybrid', posted: 'Today', tags: ['Django', 'PostgreSQL', 'REST API'] },
  { title: 'Senior Python Developer', company_name: 'Demo Systems', location: 'Remote, India', posted: '1 day ago', tags: ['Python', 'APIs', 'AWS'] },
]

function App() {
  const [query, setQuery] = useState('')
  const [apiStatus, setApiStatus] = useState('Checking API…')

  useEffect(() => {
    api.get('health/')
      .then(() => setApiStatus('API connected'))
      .catch(() => setApiStatus('Demo mode — start the Django backend'))
  }, [])

  const filteredJobs = demoJobs.filter(job =>
    `${job.title} ${job.company_name} ${job.tags.join(' ')}`.toLowerCase().includes(query.toLowerCase())
  )

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      <header className="border-b border-slate-200 bg-white">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8">
          <a href="#" className="flex items-center gap-2 text-xl font-extrabold tracking-tight">
            <span className="grid h-9 w-9 place-items-center rounded-xl bg-indigo-600 text-white"><BriefcaseBusiness size={20} /></span>
            CareerPulse <span className="text-indigo-600">AI</span>
          </a>
          <nav className="hidden items-center gap-7 text-sm font-medium text-slate-600 md:flex">
            <a href="#jobs" className="hover:text-indigo-600">Find jobs</a>
            <a href="#how" className="hover:text-indigo-600">How it works</a>
            <a href="#tracker" className="hover:text-indigo-600">Application tracker</a>
          </nav>
          <button className="rounded-lg border border-slate-200 p-2 md:hidden" aria-label="Open menu"><Menu /></button>
          <button className="hidden rounded-xl bg-indigo-600 px-4 py-2.5 text-sm font-semibold text-white hover:bg-indigo-700 sm:block">Get started</button>
        </div>
      </header>

      <main>
        <section className="bg-gradient-to-br from-slate-950 via-indigo-950 to-indigo-800 text-white">
          <div className="mx-auto grid max-w-7xl gap-10 px-4 py-16 sm:px-6 md:grid-cols-2 md:items-center md:py-24 lg:px-8">
            <div>
              <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3 py-1.5 text-xs font-semibold text-indigo-100"><Sparkles size={14} /> Your smarter job search</div>
              <h1 className="max-w-2xl text-4xl font-black leading-tight sm:text-5xl lg:text-6xl">Find the right job. <span className="text-indigo-300">Move forward.</span></h1>
              <p className="mt-5 max-w-xl text-base leading-7 text-indigo-100 sm:text-lg">Discover relevant opportunities, compare your skills with job requirements, and keep every application organized.</p>
              <div className="mt-8 flex flex-col gap-3 rounded-2xl bg-white p-2 shadow-2xl sm:flex-row">
                <label className="flex flex-1 items-center gap-3 px-3 text-slate-500"><Search size={20} /><input value={query} onChange={e => setQuery(e.target.value)} placeholder="Job title, skill or company" className="w-full py-3 text-sm text-slate-900 outline-none" /></label>
                <a href="#jobs" className="rounded-xl bg-indigo-600 px-6 py-3 text-center text-sm font-bold text-white hover:bg-indigo-700">Search jobs</a>
              </div>
              <p className="mt-3 text-xs text-indigo-200">Starter preview • Sample listings only, not live vacancies</p>
            </div>
            <div className="rounded-3xl border border-white/15 bg-white/10 p-5 shadow-2xl backdrop-blur sm:p-7">
              <div className="flex items-center justify-between"><p className="font-bold">Your job search snapshot</p><span className="rounded-full bg-emerald-400/15 px-3 py-1 text-xs text-emerald-200">Preview</span></div>
              <div className="mt-6 grid grid-cols-2 gap-3">
                <div className="rounded-2xl bg-white/10 p-4"><p className="text-3xl font-extrabold">24h</p><p className="mt-1 text-xs text-indigo-100">Recent-job filter</p></div>
                <div className="rounded-2xl bg-white/10 p-4"><p className="text-3xl font-extrabold">AI</p><p className="mt-1 text-xs text-indigo-100">Resume matching</p></div>
                <div className="col-span-2 rounded-2xl bg-white p-4 text-slate-900"><p className="text-sm font-bold">Built around your career goals</p><p className="mt-1 text-sm text-slate-500">Python • Django • DRF • Backend • Remote</p></div>
              </div>
            </div>
          </div>
        </section>

        <section id="jobs" className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
            <div><p className="text-sm font-bold uppercase tracking-wider text-indigo-600">Opportunities</p><h2 className="mt-2 text-3xl font-extrabold">Recommended jobs</h2><p className="mt-2 text-sm text-slate-500">Sample cards to establish the responsive layout.</p></div>
            <span className="text-xs text-slate-500">{apiStatus}</span>
          </div>
          <div className="mt-7 grid gap-4 lg:grid-cols-3">
            {filteredJobs.map((job, index) => (
              <article key={job.title} className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition hover:-translate-y-1 hover:shadow-lg">
                <div className="flex items-start justify-between"><span className="rounded-xl bg-indigo-50 p-3 text-indigo-700"><BriefcaseBusiness /></span><button aria-label="Save job" className="rounded-lg p-2 text-slate-400 hover:bg-slate-100 hover:text-indigo-600"><Bookmark size={19} /></button></div>
                <h3 className="mt-4 text-lg font-bold">{job.title}</h3><p className="mt-1 text-sm font-medium text-slate-500">{job.company_name}</p>
                <div className="mt-4 flex flex-wrap gap-3 text-xs text-slate-500"><span className="flex items-center gap-1"><MapPin size={14} />{job.location}</span><span className="flex items-center gap-1"><Clock3 size={14} />{job.posted}</span></div>
                <div className="mt-4 flex flex-wrap gap-2">{job.tags.map(tag => <span key={tag} className="rounded-full bg-slate-100 px-3 py-1 text-xs font-medium text-slate-600">{tag}</span>)}</div>
                <button className="mt-6 w-full rounded-xl border border-indigo-200 px-4 py-2.5 text-sm font-bold text-indigo-700 hover:bg-indigo-50">View opportunity</button>
              </article>
            ))}
            {filteredJobs.length === 0 && <p className="col-span-full rounded-xl bg-white p-6 text-slate-500">No sample jobs match this search.</p>}
          </div>
        </section>

        <section id="how" className="border-y border-slate-200 bg-white"><div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8"><h2 className="text-2xl font-extrabold">A clearer job-search workflow</h2><div className="mt-6 grid gap-4 sm:grid-cols-3"><div className="rounded-2xl bg-slate-50 p-5"><Search className="text-indigo-600" /><h3 className="mt-3 font-bold">Discover</h3><p className="mt-1 text-sm text-slate-500">Collect jobs from approved sources and filter by date, role and location.</p></div><div className="rounded-2xl bg-slate-50 p-5"><Sparkles className="text-indigo-600" /><h3 className="mt-3 font-bold">Match</h3><p className="mt-1 text-sm text-slate-500">Compare your resume skills with each job and explain the match.</p></div><div id="tracker" className="rounded-2xl bg-slate-50 p-5"><Bookmark className="text-indigo-600" /><h3 className="mt-3 font-bold">Track</h3><p className="mt-1 text-sm text-slate-500">Save opportunities and track applications through each stage.</p></div></div></div></section>
      </main>
      <footer className="bg-slate-950 px-4 py-7 text-center text-sm text-slate-400">© 2026 CareerPulse AI · Job discovery and application organization</footer>
    </div>
  )
}

export default App
