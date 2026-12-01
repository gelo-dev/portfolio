import { Hero } from '../sections/Hero'
import { SelectedWork } from '../sections/SelectedWork'
import { Profile } from '../sections/Profile'
import { Contact } from '../sections/Contact'
import { personal } from '../data/personal'
import { usePage } from '../hooks/usePage'

export function HomePage() {
  usePage(`${personal.name} — ${personal.role}`, `${personal.tagline} ${personal.intro}`)
  return <><Hero /><SelectedWork /><Profile /><Contact /></>
}
