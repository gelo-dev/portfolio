import stillroom from '../assets/stillroom.svg'
import afterHours from '../assets/after-hours.svg'
import fieldnotes from '../assets/fieldnotes.svg'
import commonGround from '../assets/common-ground.svg'
import frameByFrame from '../assets/frame-by-frame.svg'
import sundaySend from '../assets/sunday-send.svg'

export const categories = ['Web Development', 'Graphic Design', 'Email Marketing']

// These are editable concept projects. Each slug becomes a case-study URL.
export const projects = [
  {
    slug: 'stillroom-studio', title: 'Stillroom Studio', category: categories[0], type: 'WordPress website',
    image: stillroom, alt: 'Warm-toned Stillroom Studio homepage mockup with an arched architectural illustration',
    description: 'An editorial website concept for an interiors studio, built around a quieter way to browse its work.',
    brief: 'Create a home for an interiors portfolio that gives photography and project narratives equal room.',
    approach: 'Use a restrained type scale and warm neutrals. Structure the WordPress content around repeatable project pages and a simple inquiry path.',
    deliverables: ['Homepage design', 'Project template', 'WordPress content model'],
  },
  {
    slug: 'after-hours', title: 'After Hours', category: categories[1], type: 'Event branding',
    image: afterHours, alt: 'Orange After Hours music poster with heavy black typography',
    description: 'An expressive visual identity concept for an independent music night.',
    brief: 'Create an identity that stays legible at poster scale and carries the same energy into social announcements.',
    approach: 'Combine oversized typography with a single graphic motif and a warm, high-contrast palette.',
    deliverables: ['Event identity', 'Poster artwork', 'Social announcement templates'],
  },
  {
    slug: 'fieldnotes', title: 'Fieldnotes', category: categories[0], type: 'Web application',
    image: fieldnotes, alt: 'Green project dashboard mockup with summary cards and a line chart',
    description: 'A dashboard concept for organizing project notes and seeing progress at a glance.',
    brief: 'Give a small creative team one place to review project activity and capture decisions.',
    approach: 'Build the interface around readable summaries, reusable components, and keyboard-friendly interactions.',
    deliverables: ['Dashboard prototype', 'Component library', 'Responsive layouts'],
  },
  {
    slug: 'common-ground', title: 'Common Ground', category: categories[1], type: 'Marketing creatives',
    image: commonGround, alt: 'Yellow and cream Common Ground campaign mockups',
    description: 'A coordinated set of campaign assets for a concept community brand.',
    brief: 'Make one visual direction work across formats with very different proportions.',
    approach: 'Repeat a clear type hierarchy and a small set of graphic elements across the asset family.',
    deliverables: ['Campaign artwork', 'Social layouts', 'Print mockup'],
  },
  {
    slug: 'frame-by-frame', title: 'Frame by Frame', category: categories[1], type: 'Photobooth mockups',
    image: frameByFrame, alt: 'Two illustrated pink and plum photobooth strip layouts',
    description: 'A pair of photobooth strip templates designed around different event moods.',
    brief: 'Design keepsakes with space for event details and enough room for each photo to breathe.',
    approach: 'Keep the photo grid consistent and use palette and typography to distinguish each version.',
    deliverables: ['Photo strip templates', 'Print mockups', 'Color variants'],
  },
  {
    slug: 'sunday-send', title: 'Sunday Send', category: categories[2], type: 'Klaviyo email campaign',
    image: sundaySend, alt: 'Sunday Send email concept shown in a mobile mockup',
    description: 'A mobile-first Klaviyo campaign concept for a weekend editorial newsletter.',
    brief: 'Create a repeatable email that accommodates changing imagery, copy, and calls to action.',
    approach: 'Use a single-column layout, concise sections, and a prominent call to action that holds up on narrow screens.',
    deliverables: ['Email design', 'Reusable modules', 'Mobile layout'],
  },
]
