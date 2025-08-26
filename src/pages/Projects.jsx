import React, { useEffect, useState } from 'react'
import { motion } from 'framer-motion'

export default function Projects() {
  const [repos, setRepos] = useState([])

  useEffect(() => {
    fetch('https://api.github.com/users/skfamim251/repos')
      .then(res => res.json())
      .then(data => {
        const filtered = data.filter(repo => !repo.fork)
        setRepos(filtered)
      })
  }, [])

  return (
    <div className="p-10">
      <h2 className="text-3xl font-bold mb-6">My Projects</h2>
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {repos.map((repo, i) => (
          <motion.a
            key={repo.id}
            href={repo.html_url}
            target="_blank"
            rel="noopener noreferrer"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
            className="block p-4 bg-white shadow rounded hover:shadow-lg"
          >
            <h3 className="text-xl font-semibold">{repo.name}</h3>
            <p className="text-sm text-gray-600">{repo.description || "No description"}</p>
            <div className="text-xs text-gray-500 mt-2">
              ⭐ {repo.stargazers_count} • Updated {new Date(repo.updated_at).toLocaleDateString()}
            </div>
          </motion.a>
        ))}
      </div>
    </div>
  )
}
