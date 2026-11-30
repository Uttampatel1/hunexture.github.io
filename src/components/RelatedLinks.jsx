import React from 'react'
import { Link } from 'react-router-dom'
import './RelatedLinks.css'

const RelatedLinks = ({ groups }) => {
  const shown = groups.filter((g) => g.links.length)
  if (!shown.length) return null
  return (
    <nav className="rl" aria-label="Related pages">
      <div className="rl-inner">
        {shown.map((group) => (
          <div key={group.title} className="rl-group">
            <h2 className="rl-title">{group.title}</h2>
            <ul className="rl-list">
              {group.links.map((l) => (
                <li key={l.path}>
                  <Link to={l.path} className="rl-link">
                    <span className="rl-label">{l.label}</span>
                    <span className="rl-desc">{l.description}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </nav>
  )
}

export default RelatedLinks
