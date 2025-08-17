import Link from 'next/link'
import Image from 'next/image'

interface ProjectCardProps {
  title: string
  description: string
  tech: string[]
  category: string
  image: string
  liveUrl: string
  featured?: boolean
}

export default function ProjectCard({
  title,
  description,
  tech,
  category,
  image,
  liveUrl,
  featured = false
}: ProjectCardProps) {
  return (
    <div className="bg-white rounded-xl overflow-hidden shadow-sm hover:shadow-lg transition-all duration-300 group">
      {/* Project Image */}
      <div className="relative h-48 bg-gray-200 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-accent-500 to-accent-700 opacity-20"></div>
        <div className="absolute inset-0 flex items-center justify-center">
          <span className="text-gray-500 text-lg">Project Image</span>
        </div>
        {featured && (
          <div className="absolute top-4 left-4 bg-accent-600 text-white px-3 py-1 rounded-full text-sm font-medium">
            Featured
          </div>
        )}
        <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-20 transition-all duration-300 flex items-center justify-center">
          <Link
            href={liveUrl}
            className="bg-white text-gray-900 px-4 py-2 rounded-lg font-medium opacity-0 group-hover:opacity-100 transition-all duration-300 transform translate-y-4 group-hover:translate-y-0"
          >
            View Project
          </Link>
        </div>
      </div>

      {/* Project Content */}
      <div className="p-6">
        <div className="flex items-center justify-between mb-3">
          <span className="text-sm text-accent-600 font-medium bg-accent-50 px-3 py-1 rounded-full">
            {category}
          </span>
        </div>
        
        <h3 className="text-xl font-semibold text-gray-900 mb-3">
          {title}
        </h3>
        
        <p className="text-gray-600 mb-4 line-clamp-2">
          {description}
        </p>
        
        <div className="flex flex-wrap gap-2">
          {tech.map((techItem) => (
            <span
              key={techItem}
              className="text-xs text-gray-600 bg-gray-100 px-2 py-1 rounded"
            >
              {techItem}
            </span>
          ))}
        </div>
      </div>
    </div>
  )
}
