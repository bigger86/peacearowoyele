import { useState, useEffect } from 'react'
import { supabase } from '../lib/supabase'

export function useProjectDetails(slug) {
  const [project, setProject] = useState(null)
  const [conceptImages, setConceptImages] = useState([])
  const [galleryImages, setGalleryImages] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    if (slug) {
      fetchProjectDetails()
    }
  }, [slug])

  async function fetchProjectDetails() {
    try {
      setLoading(true)
      setError(null)

      const { data: projectData, error: projectError } = await supabase
        .from('projects')
        .select('*')
        .eq('slug', slug)
        .eq('status', 'published')
        .single()

      if (projectError) throw projectError

      setProject(projectData)

      const { data: imagesData, error: imagesError } = await supabase
        .from('project_images')
        .select('*')
        .eq('project_id', projectData.id)
        .order('display_order', { ascending: true })

      if (imagesError) throw imagesError

      const images = imagesData || []
      setConceptImages(images.filter(img => img.section === 'concept'))
      setGalleryImages(images.filter(img => img.section !== 'concept'))
    } catch (error) {
      console.error('Error fetching project details:', error)
      setError(error.message)
    } finally {
      setLoading(false)
    }
  }

  return { project, conceptImages, galleryImages, loading, error, refetch: fetchProjectDetails }
}
