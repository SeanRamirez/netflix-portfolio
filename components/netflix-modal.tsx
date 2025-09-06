"use client"

import { X, Play, Plus, ThumbsUp, ExternalLink, Github } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"

interface ModalItem {
  id: string
  title: string
  description: string
  thumbnail: string
  videoUrl?: string
  technologies?: string[]
  liveUrl?: string
  githubUrl?: string
  publishDate?: string
  readTime?: string
  url?: string
  platform?: string
  username?: string
  [key: string]: any
}

interface NetflixModalProps {
  item: ModalItem | null
  isOpen: boolean
  onClose: () => void
  type: "project" | "blog" | "connect"
}

export function NetflixModal({ item, isOpen, onClose, type }: NetflixModalProps) {
  if (!isOpen || !item) return null

  const renderProjectContent = () => (
    <>
      <div className="aspect-video relative rounded-lg overflow-hidden mb-6">
        <img src={item.videoUrl || item.thumbnail} alt={item.title} className="w-full h-full object-cover" />
        <div className="absolute inset-0 bg-black/20" />
        <Button
          size="icon"
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-white/20 hover:bg-white/30 text-white border-2 border-white/50 rounded-full w-16 h-16"
        >
          <Play className="h-8 w-8 ml-1" />
        </Button>
      </div>

      <div className="space-y-4">
        <div className="flex gap-3">
          {item.liveUrl && (
            <Button asChild className="bg-primary hover:bg-primary/90">
              <a href={item.liveUrl} target="_blank" rel="noopener noreferrer">
                <ExternalLink className="mr-2 h-4 w-4" />
                Live Demo
              </a>
            </Button>
          )}
          {item.githubUrl && (
            <Button variant="outline" asChild>
              <a href={item.githubUrl} target="_blank" rel="noopener noreferrer">
                <Github className="mr-2 h-4 w-4" />
                Code
              </a>
            </Button>
          )}
          <Button variant="ghost" size="icon">
            <Plus className="h-5 w-5" />
          </Button>
          <Button variant="ghost" size="icon">
            <ThumbsUp className="h-5 w-5" />
          </Button>
        </div>

        <p className="text-foreground/80 leading-relaxed">{item.description}</p>

        {item.technologies && (
          <div className="space-y-2">
            <h4 className="font-semibold">Technologies Used:</h4>
            <div className="flex flex-wrap gap-2">
              {item.technologies.map((tech) => (
                <Badge key={tech} variant="secondary">
                  {tech}
                </Badge>
              ))}
            </div>
          </div>
        )}
      </div>
    </>
  )

  const renderBlogContent = () => (
    <>
      <div className="aspect-video relative rounded-lg overflow-hidden mb-6">
        <img src={item.thumbnail || "/placeholder.svg"} alt={item.title} className="w-full h-full object-cover" />
      </div>

      <div className="space-y-4">
        <div className="flex items-center gap-4 text-sm text-muted-foreground">
          {item.publishDate && <span>{new Date(item.publishDate).toLocaleDateString()}</span>}
          {item.readTime && <span>{item.readTime}</span>}
        </div>

        <p className="text-foreground/80 leading-relaxed">{item.description || item.excerpt}</p>

        <Button asChild className="bg-primary hover:bg-primary/90">
          <a href={item.url} target="_blank" rel="noopener noreferrer">
            Read Full Article
          </a>
        </Button>
      </div>
    </>
  )

  const renderConnectContent = () => (
    <>
      <div className="aspect-square relative rounded-lg overflow-hidden mb-6 max-w-sm mx-auto">
        <img src={item.thumbnail || "/placeholder.svg"} alt={item.platform} className="w-full h-full object-cover" />
      </div>

      <div className="space-y-4 text-center">
        <div>
          <h4 className="font-semibold text-lg">{item.platform}</h4>
          <p className="text-muted-foreground">{item.username}</p>
        </div>

        <p className="text-foreground/80 leading-relaxed">{item.description}</p>

        <Button asChild className="bg-primary hover:bg-primary/90">
          <a href={item.url} target="_blank" rel="noopener noreferrer">
            Connect on {item.platform}
          </a>
        </Button>
      </div>
    </>
  )

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-black/80" onClick={onClose} />

      <div className="relative bg-card rounded-lg max-w-4xl w-full max-h-[90vh] overflow-y-auto netflix-fade-in">
        <Button
          variant="ghost"
          size="icon"
          className="absolute top-4 right-4 z-10 bg-black/50 hover:bg-black/70 text-white rounded-full"
          onClick={onClose}
        >
          <X className="h-5 w-5" />
        </Button>

        <div className="p-8">
          <h2 className="text-3xl font-bold mb-6">{item.title}</h2>

          {type === "project" && renderProjectContent()}
          {type === "blog" && renderBlogContent()}
          {type === "connect" && renderConnectContent()}
        </div>
      </div>
    </div>
  )
}
