import React from 'react'
import './TechMarquee.css'

// Technologies listed on the service and AI pages, as an endless strip.
const tools = [
  ['Node.js', 'nodedotjs'], ['React Native', 'reactnative'], ['Android', 'android'], ['iOS', 'ios'],
  ['Java', 'java'], ['.NET', 'dotnet'], ['PHP', 'php'], ['WordPress', 'wordpress'], ['Shopify', 'shopify'],
  ['MySQL', 'mysql'], ['MongoDB', 'mongodb'], ['Firebase', 'firebase'], ['AWS', 'aws'], ['Google Cloud', 'gcp'],
  ['Azure', 'azure'], ['Docker', 'docker'], ['Kubernetes', 'kubernetes'], ['Figma', 'figma'],
  ['OpenAI', 'openai'], ['Gemini', 'gemini'], ['TensorFlow', 'tensorflow']
]

const Row = ({ copy }) => (
  <ul className="tm-row" aria-hidden={copy || undefined}>
    {tools.map(([name, icon]) => (
      <li key={name} className="tm-item">
        <img src={`${process.env.PUBLIC_URL}/images/tech-icons/${icon}.svg`} alt="" width="24" height="24" loading="lazy" />
        {name}
      </li>
    ))}
  </ul>
)

const TechMarquee = () => (
  <section className="tm" aria-label="Technologies we work with">
    <div className="tm-track">
      <Row />
      {/* second copy makes the loop seamless */}
      <Row copy />
    </div>
  </section>
)

export default TechMarquee
