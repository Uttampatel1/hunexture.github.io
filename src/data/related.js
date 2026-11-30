// Which pages point to each other. Used by the app (RelatedLinks) and by the
// prerender step, so visitors and crawlers see the same internal links.
import { servicesData } from './servicesData'
import { articles } from './articles'
import { hireData } from './hireData'

const serviceForCategory = {
  ai: 'ai-solutions',
  web: 'web-development',
  mobile: 'app-development',
  cloud: 'cloud-integration',
  marketing: 'digital-marketing',
}

const serviceLink = (s) => ({ label: s.title, path: `/services/${s.slug}/`, description: s.shortDescription })
const articleLink = (a) => ({ label: a.title, path: `/insights/${a.slug}/`, description: a.description })

const hireLink = (h) => ({ label: h.h1.charAt(0).toUpperCase() + h.h1.slice(1), path: `/hire/${h.slug}/`, description: h.description.split('. ')[0] + '.' })

export const relatedForService = (slug) => [
  { title: 'Hire developers for this', links: hireData.filter((h) => h.service === `/services/${slug}`).map(hireLink) },
  { title: 'Related guides', links: articles.filter((a) => a.services.includes(slug)).map(articleLink) },
  { title: 'Other services', links: servicesData.filter((s) => s.slug !== slug).map(serviceLink) },
]

export const relatedForArticle = (slug) => {
  const article = articles.find((a) => a.slug === slug)
  if (!article) return []
  return [
    { title: 'Hire developers', links: hireData.filter((h) => (article.hire || []).includes(h.slug)).map(hireLink) },
    { title: 'Related services', links: servicesData.filter((s) => article.services.includes(s.slug)).map(serviceLink) },
  ]
}

export const relatedForProject = (category) => [
  { title: 'Related service', links: servicesData.filter((s) => s.slug === serviceForCategory[category]).map(serviceLink) },
]

export const guidesForHire = (slug) => articles.filter((a) => (a.hire || []).includes(slug)).map(articleLink)
