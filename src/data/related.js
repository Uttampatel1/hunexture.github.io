// Which pages point to each other. Used by the app (RelatedLinks) and by the
// prerender step, so visitors and crawlers see the same internal links.
import { servicesData } from './servicesData'
import { articles } from './articles'

const serviceForCategory = {
  ai: 'ai-solutions',
  web: 'web-development',
  mobile: 'app-development',
  cloud: 'cloud-integration',
  marketing: 'digital-marketing',
}

const serviceLink = (s) => ({ label: s.title, path: `/services/${s.slug}/`, description: s.shortDescription })
const articleLink = (a) => ({ label: a.title, path: `/insights/${a.slug}/`, description: a.description })

export const relatedForService = (slug) => [
  { title: 'Related guides', links: articles.filter((a) => a.services.includes(slug)).map(articleLink) },
  { title: 'Other services', links: servicesData.filter((s) => s.slug !== slug).map(serviceLink) },
]

export const relatedForArticle = (slug) => {
  const article = articles.find((a) => a.slug === slug)
  if (!article) return []
  return [{ title: 'Related services', links: servicesData.filter((s) => article.services.includes(s.slug)).map(serviceLink) }]
}

export const relatedForProject = (category) => [
  { title: 'Related service', links: servicesData.filter((s) => s.slug === serviceForCategory[category]).map(serviceLink) },
]
