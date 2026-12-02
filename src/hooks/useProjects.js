import { useState, useEffect } from 'react'
import { supabase } from '../lib/supabase'

export function useProjects({ includeAll = false } = {}) {
  const [projects, setProjects] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    fetchProjects()
  }, [includeAll])

  async function fetchProjects() {
    try {
      setLoading(true)
      setError(null)

      let query = supabase
        .from('projects')
        .select(`
          id,
          title,
          slug,
          description,
          client_name,
          project_type,
          year,
          featured,
          status,
          thumbnail_url,
          created_at
        `)

      if (!includeAll) {
        query = query.eq('status', 'published')
      }

      const { data, error } = await query.order('display_order', { ascending: true })

      if (error) throw error

      setProjects(data || [])
    } catch (error) {
      console.error('Error fetching projects:', error)
      setError(error.message)
    } finally {
      setLoading(false)
    }
  }

  return { projects, loading, error, refetch: fetchProjects }
}
