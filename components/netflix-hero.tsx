"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Play, Info } from "lucide-react"

interface HeroData {
  name: string
  title: string
  subtitle: string
  videoUrl: string
}

interface NetflixHeroProps {
  data: HeroData
}

export function NetflixHero({ data }: NetflixHeroProps) {
  const [isVideoLoaded, setIsVideoLoaded] = useState(false)

  useEffect(() => {
    // Simulate video loading
    const timer = setTimeout(() => setIsVideoLoaded(true), 1000)
    return () => clearTimeout(timer)
  }, [])

  return (
    <div className="relative h-screen w-full overflow-hidden">
      {/* Background Video/Image */}
      <div className="absolute inset-0 z-0">
        <img
          src={data.videoUrl || "/placeholder.svg"}
          alt="Hero background"
          className="h-full w-full object-cover"
          onLoad={() => setIsVideoLoaded(true)}
        />
        <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/40 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent" />
      </div>

      {/* Content */}
      <div className="relative z-10 flex h-full items-center">
        <div className="container mx-auto px-4">
          <div className="max-w-2xl space-y-6 netflix-fade-in">
            <h1 className="text-6xl md:text-8xl font-bold text-white netflix-glow">{data.name}</h1>
            <h2 className="text-2xl md:text-3xl font-semibold text-white/90">{data.title}</h2>
            <p className="text-lg md:text-xl text-white/80 leading-relaxed">{data.subtitle}</p>

            <div className="flex gap-4 pt-4">
              <Button size="lg" className="bg-white text-black hover:bg-white/90 font-semibold px-8">
                <Play className="mr-2 h-5 w-5" />
                View Projects
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="border-white/50 text-white hover:bg-white/10 font-semibold px-8 bg-transparent"
              >
                <Info className="mr-2 h-5 w-5" />
                More Info
              </Button>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 z-10">
        <div className="animate-bounce">
          <div className="w-6 h-10 border-2 border-white/50 rounded-full flex justify-center">
            <div className="w-1 h-3 bg-white/50 rounded-full mt-2 animate-pulse" />
          </div>
        </div>
      </div>
    </div>
  )
}
