"use client"

import { useState } from "react"
import { NetflixHero } from "@/components/netflix-hero"
import { NetflixRow } from "@/components/netflix-row"
import { NetflixModal } from "@/components/netflix-modal"
import portfolioData from "@/data/portfolio.json"

export default function HomePage() {
  const [modalItem, setModalItem] = useState<any>(null)
  const [modalType, setModalType] = useState<"project" | "blog" | "connect">("project")
  const [isModalOpen, setIsModalOpen] = useState(false)

  const openModal = (item: any, type: "project" | "blog" | "connect") => {
    setModalItem(item)
    setModalType(type)
    setIsModalOpen(true)
  }

  const closeModal = () => {
    setIsModalOpen(false)
    setModalItem(null)
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Hero Section */}
      <NetflixHero data={portfolioData.hero} />

      {/* Content Rows */}
      <div className="relative z-10 -mt-32 space-y-12 pb-20">
        {/* Featured Projects */}
        <NetflixRow
          title="Featured Projects"
          items={portfolioData.featuredProjects}
          onItemClick={(item) => openModal(item, "project")}
        />

        {/* All Projects */}
        <NetflixRow
          title="All Projects"
          items={portfolioData.allProjects}
          onItemClick={(item) => openModal(item, "project")}
        />

        {/* Blogs */}
        <NetflixRow title="Latest Blogs" items={portfolioData.blogs} onItemClick={(item) => openModal(item, "blog")} />

        {/* Connect with Me */}
        <NetflixRow
          title="Connect with Me"
          items={portfolioData.connect}
          onItemClick={(item) => openModal(item, "connect")}
        />
      </div>

      {/* Modal */}
      <NetflixModal item={modalItem} isOpen={isModalOpen} onClose={closeModal} type={modalType} />
    </div>
  )
}
