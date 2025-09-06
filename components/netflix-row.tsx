"use client"

import { useState } from "react"
import { ChevronLeft, ChevronRight } from "lucide-react"
import { Button } from "@/components/ui/button"

interface RowItem {
  id: string
  title: string
  thumbnail: string
  description?: string
  [key: string]: any
}

interface NetflixRowProps {
  title: string
  items: RowItem[]
  onItemClick: (item: RowItem) => void
}

export function NetflixRow({ title, items, onItemClick }: NetflixRowProps) {
  const [scrollPosition, setScrollPosition] = useState(0)
  const itemWidth = 300
  const gap = 16
  const itemsPerView = 4
  const maxScroll = Math.max(0, (items.length - itemsPerView) * (itemWidth + gap))

  const scroll = (direction: "left" | "right") => {
    const scrollAmount = (itemWidth + gap) * 2
    const newPosition =
      direction === "left"
        ? Math.max(0, scrollPosition - scrollAmount)
        : Math.min(maxScroll, scrollPosition + scrollAmount)

    setScrollPosition(newPosition)
  }

  return (
    <div className="mb-12">
      <h2 className="text-2xl font-bold text-white mb-4 px-4">{title}</h2>

      <div className="relative group">
        {/* Left scroll button */}
        {scrollPosition > 0 && (
          <Button
            variant="ghost"
            size="icon"
            className="absolute left-0 top-1/2 -translate-y-1/2 z-10 bg-black/50 hover:bg-black/70 text-white opacity-0 group-hover:opacity-100 transition-opacity"
            onClick={() => scroll("left")}
          >
            <ChevronLeft className="h-6 w-6" />
          </Button>
        )}

        {/* Right scroll button */}
        {scrollPosition < maxScroll && (
          <Button
            variant="ghost"
            size="icon"
            className="absolute right-0 top-1/2 -translate-y-1/2 z-10 bg-black/50 hover:bg-black/70 text-white opacity-0 group-hover:opacity-100 transition-opacity"
            onClick={() => scroll("right")}
          >
            <ChevronRight className="h-6 w-6" />
          </Button>
        )}

        {/* Items container */}
        <div className="overflow-hidden px-4">
          <div
            className="flex gap-4 transition-transform duration-500 ease-out"
            style={{ transform: `translateX(-${scrollPosition}px)` }}
          >
            {items.map((item) => (
              <div
                key={item.id}
                className="flex-shrink-0 w-[300px] cursor-pointer netflix-card-hover"
                onClick={() => onItemClick(item)}
              >
                <div className="relative aspect-video rounded-lg overflow-hidden bg-card">
                  <img
                    src={item.thumbnail || "/placeholder.svg"}
                    alt={item.title}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-0 hover:opacity-100 transition-opacity duration-300" />
                  <div className="absolute bottom-4 left-4 right-4 opacity-0 hover:opacity-100 transition-opacity duration-300">
                    <h3 className="text-white font-semibold text-lg mb-1">{item.title}</h3>
                    {item.description && <p className="text-white/80 text-sm line-clamp-2">{item.description}</p>}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
