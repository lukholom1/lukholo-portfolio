import { useEffect, useRef, useState } from 'react'

// Add, remove, or edit certifications here. Each one links to its PDF in
// /public/certificates — drop a new file there and reference it as file.
const certifications = [
  { name: 'IT Support Technician',
   issuer: 'Alison',
   date: 'Mar 2026'
  },
  { name: 'AI Bootcamp',
   issuer: 'CAPACITI',
   date: 'Jun 2026'
  },
  { name: 'Google AI Essentials Specialization',
   issuer: 'Google · Coursera',
   date: 'May 2026'
  },
  { name: 'Workplace Conflict Management',
   issuer: 'TIPP Academy',
   date: '2025'
  },
  {
    name: 'Generative AI: Prompt Engineering Basics',
    issuer: 'IBM · Coursera',
    date: 'May 2026',
    file: '/certificates/generative-ai-prompt-engineering-basics.pdf',
  },
  {
    name: 'AI For Everyone',
    issuer: 'DeepLearning.AI · Coursera',
    date: 'May 2026',
    file: '/certificates/ai-for-everyone.pdf',
  },
  {
    name: 'Introduction to Generative AI',
    issuer: 'Google Cloud · Coursera',
    date: 'May 2026',
    file: '/certificates/introduction-to-generative-ai.pdf',
  },
  {
    name: 'AI Essentials',
    issuer: 'Intel · Coursera',
    date: 'May 2026',
    file: '/certificates/ai-essentials.pdf',
  },
  {
    name: 'Generative AI with Large Language Models',
    issuer: 'DeepLearning.AI & AWS · Coursera',
    date: 'May 2026',
    file: '/certificates/generative-ai-large-language-models.pdf',
  },
  {
    name: 'AI Foundations: Prompt Engineering with ChatGPT',
    issuer: 'Arizona State University · Coursera',
    date: 'Jun 2026',
    file: '/certificates/ai-foundations-prompt-engineering-chatgpt.pdf',
  },
  {
    name: 'IT Customer Support Basics',
    issuer: 'Cisco Networking Academy',
    date: 'Jun 2026',
    file: '/certificates/it-customer-support-basics-cisco.pdf',
  },
  {
    name: 'Supervised Machine Learning: Regression and Classification',
    issuer: 'DeepLearning.AI & Stanford University · Coursera',
    date: 'Jun 2026',
    file: '/certificates/supervised-machine-learning.pdf',
  },
  {
    name: 'Introduction to Artificial Intelligence (AI)',
    issuer: 'IBM · Coursera',
    date: 'Jun 2026',
    file: '/certificates/introduction-to-ai.pdf',
  },
  {
    name: 'Python for Data Science, AI & Development',
    issuer: 'IBM · Coursera',
    date: 'Jun 2026',
    file: '/certificates/python-for-data-science-ai-development.pdf',
  },
  {
    name: 'Advanced Learning Algorithms',
    issuer: 'DeepLearning.AI & Stanford University · Coursera',
    date: 'Jun 2026',
    file: '/certificates/advanced-learning-algorithms.pdf',
  },
  {
    name: 'Unsupervised Learning, Recommenders, Reinforcement Learning',
    issuer: 'DeepLearning.AI & Stanford University · Coursera',
    date: 'Jun 2026',
    file: '/certificates/unsupervised-learning.pdf',
  },
  {
    name: 'Introduction to Responsible AI',
    issuer: 'Google Cloud · Coursera',
    date: 'Jun 2026',
    file: '/certificates/introduction-to-responsible-ai.pdf',
  },
  {
    name: 'Trustworthy AI: Managing Bias, Ethics, and Accountability',
    issuer: 'Johns Hopkins University · Coursera',
    date: 'Jun 2026',
    file: '/certificates/trustworthy-ai.pdf',
  },
]

export default function Certifications() {
  const [cert, setCert] = useState(null)
  const dialog = useRef(null)

  useEffect(() => {
    if (cert) dialog.current.showModal()
  }, [cert])

  return (
    <section id="certifications" className="block wrap">
      <h2>Certificates</h2>
      <p className="sub">Select one with "View" to read the actual certificate.</p>
      <ul className="certs">
        {certifications.map((c) => (
          <li key={c.name}>
            <div>
              <strong>{c.name}</strong>
              <span>{c.issuer}, {c.date}</span>
            </div>
            {c.file && <button type="button" onClick={() => setCert(c)} aria-label={`View ${c.name}`}>View</button>}
          </li>
        ))}
      </ul>

      <dialog ref={dialog} className="viewer" onClose={() => setCert(null)}>
        {cert && (
          <>
            <div className="viewer-bar">
              <strong>{cert.name}</strong>
              <a href={cert.file} target="_blank" rel="noreferrer">Open in new tab</a>
              <button type="button" onClick={() => dialog.current.close()}>Close</button>
            </div>
            <iframe src={cert.file} title={cert.name} />
          </>
        )}
      </dialog>
    </section>
  )
}
