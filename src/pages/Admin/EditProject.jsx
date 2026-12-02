import { useState, useEffect } from 'react'
import { useNavigate, useParams, Link } from 'react-router-dom'
import { supabase } from '../../lib/supabase'
import './AddProject.css'

function emptySwatch() {
  return { name: '', hex: '#000000' }
}

function EditProject() {
  const { id } = useParams()
  const navigate = useNavigate()
  const [loading, setLoading] = useState(false)
  const [fetching, setFetching] = useState(true)
  const [uploading, setUploading] = useState(false)
  const [notFound, setNotFound] = useState(false)
  const [formData, setFormData] = useState({
    title: '', slug: '', description: '', client_name: '',
    project_type: 'Brand Identity', year: new Date().getFullYear(),
    featured: false, status: 'published',
    role: '', statement: '', deliverables: '', concept_heading: '', concept_body: '',
  })
  const [palette, setPalette] = useState([])
  const [conceptImages, setConceptImages] = useState([])
  const [galleryImages, setGalleryImages] = useState([])

  useEffect(() => { fetchProject() }, [id])

  async function fetchProject() {
    setFetching(true)

    const { data: project, error: projectError } = await supabase
      .from('projects')
      .select('*')
      .eq('id', id)
      .single()

    if (projectError || !project) {
      setNotFound(true)
      setFetching(false)
      return
    }

    setFormData({
      title: project.title || '',
      slug: project.slug || '',
      description: project.description || '',
      client_name: project.client_name || '',
      project_type: project.project_type || 'Brand Identity',
      year: project.year || new Date().getFullYear(),
      featured: !!project.featured,
      status: project.status || 'published',
      role: project.role || '',
      statement: project.statement || '',
      deliverables: project.deliverables || '',
      concept_heading: project.concept_heading || '',
      concept_body: project.concept_body || '',
    })
    setPalette(Array.isArray(project.palette) ? project.palette : [])

    const { data: images } = await supabase
      .from('project_images')
      .select('*')
      .eq('project_id', id)
      .order('display_order', { ascending: true })

    const all = images || []
    setConceptImages(all.filter(img => img.section === 'concept').map(img => img.image_url))
    setGalleryImages(
      all
        .filter(img => img.section !== 'concept')
        .map(img => ({ image_url: img.image_url, gallery_label: img.gallery_label || '' }))
    )

    setFetching(false)
  }

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target
    setFormData(prev => ({ ...prev, [name]: type === 'checkbox' ? checked : value }))
  }

  async function uploadFiles(files) {
    const uploadedUrls = []
    for (const file of files) {
      try {
        const fileExt = file.name.split('.').pop()
        const fileName = `${Date.now()}-${Math.random().toString(36).substring(7)}.${fileExt}`
        const filePath = `projects/${formData.slug || 'temp'}/${fileName}`

        const { error: uploadError } = await supabase.storage.from('portfolio-images').upload(filePath, file)
        if (uploadError) throw uploadError

        const { data: { publicUrl } } = supabase.storage.from('portfolio-images').getPublicUrl(filePath)
        uploadedUrls.push(publicUrl)
      } catch (error) {
        console.error('Error uploading file:', error)
        alert(`Error uploading ${file.name}: ${error.message}`)
      }
    }
    return uploadedUrls
  }

  const handleGalleryUpload = async (e) => {
    const files = Array.from(e.target.files)
    if (files.length === 0) return
    setUploading(true)
    const urls = await uploadFiles(files)
    setGalleryImages(prev => [...prev, ...urls.map(url => ({ image_url: url, gallery_label: '' }))])
    setUploading(false)
  }

  const handleConceptUpload = async (e) => {
    const files = Array.from(e.target.files)
    if (files.length === 0) return
    setUploading(true)
    const urls = await uploadFiles(files)
    setConceptImages(prev => [...prev, ...urls])
    setUploading(false)
  }

  const updateGalleryLabel = (index, label) => {
    setGalleryImages(prev => prev.map((img, i) => (i === index ? { ...img, gallery_label: label } : img)))
  }
  const removeGalleryImage = (index) => setGalleryImages(prev => prev.filter((_, i) => i !== index))
  const removeConceptImage = (index) => setConceptImages(prev => prev.filter((_, i) => i !== index))

  const addSwatch = () => setPalette(prev => [...prev, emptySwatch()])
  const updateSwatch = (index, field, value) => {
    setPalette(prev => prev.map((s, i) => (i === index ? { ...s, [field]: value } : s)))
  }
  const removeSwatch = (index) => setPalette(prev => prev.filter((_, i) => i !== index))

  const handleSubmit = async (e) => {
    e.preventDefault()

    if (galleryImages.length === 0 && conceptImages.length === 0) {
      alert('Please keep at least one image')
      return
    }

    setLoading(true)

    try {
      const thumbnail = galleryImages[0]?.image_url || conceptImages[0]

      const { error: projectError } = await supabase
        .from('projects')
        .update({ ...formData, palette, thumbnail_url: thumbnail })
        .eq('id', id)

      if (projectError) throw projectError

      const { error: deleteImagesError } = await supabase
        .from('project_images')
        .delete()
        .eq('project_id', id)

      if (deleteImagesError) throw deleteImagesError

      const imageRecords = [
        ...conceptImages.map((url, index) => ({
          project_id: id, image_url: url, display_order: index,
          is_thumbnail: index === 0 && !galleryImages.length, section: 'concept',
        })),
        ...galleryImages.map((img, index) => ({
          project_id: id, image_url: img.image_url, gallery_label: img.gallery_label || null,
          display_order: index, is_thumbnail: index === 0, section: 'gallery',
        })),
      ]

      if (imageRecords.length > 0) {
        const { error: imagesError } = await supabase.from('project_images').insert(imageRecords)
        if (imagesError) throw imagesError
      }

      navigate('/admin/projects')
    } catch (error) {
      console.error('Error updating project:', error)
      alert('Error updating project: ' + error.message)
    } finally {
      setLoading(false)
    }
  }

  if (fetching) {
    return (
      <div className="add-project-page">
        <div className="add-project-header">
          <Link to="/admin/projects" className="back-link">← Back to Projects</Link>
          <h1>Loading project...</h1>
        </div>
      </div>
    )
  }

  if (notFound) {
    return (
      <div className="add-project-page">
        <div className="add-project-header">
          <Link to="/admin/projects" className="back-link">← Back to Projects</Link>
          <h1>Project not found</h1>
        </div>
      </div>
    )
  }

  return (
    <div className="add-project-page">
      <div className="add-project-header">
        <Link to="/admin/projects" className="back-link">← Back to Projects</Link>
        <h1>Edit Project</h1>
      </div>

      <div className="add-project-container">
        <form onSubmit={handleSubmit} className="project-form">
          <div className="form-section">
            <h2>Project Details</h2>
            <div className="form-group">
              <label htmlFor="title">Project Title *</label>
              <input type="text" id="title" name="title" value={formData.title} onChange={handleChange} required />
            </div>
            <div className="form-group">
              <label htmlFor="slug">URL Slug *</label>
              <input type="text" id="slug" name="slug" value={formData.slug} onChange={handleChange} required />
              <small>Changing this changes the project's public URL</small>
            </div>
            <div className="form-group">
              <label htmlFor="description">Description</label>
              <textarea id="description" name="description" value={formData.description} onChange={handleChange} rows="4" />
            </div>
            <div className="form-group">
              <label htmlFor="role">My role</label>
              <input type="text" id="role" name="role" value={formData.role} onChange={handleChange} />
            </div>
          </div>

          <div className="form-section">
            <h2>Project Information</h2>
            <div className="form-row">
              <div className="form-group">
                <label htmlFor="client_name">Client Name</label>
                <input type="text" id="client_name" name="client_name" value={formData.client_name} onChange={handleChange} />
              </div>
              <div className="form-group">
                <label htmlFor="project_type">Project Type</label>
                <select id="project_type" name="project_type" value={formData.project_type} onChange={handleChange}>
                  <option value="Brand Identity">Brand Identity</option>
                  <option value="Logo Design">Logo Design</option>
                  <option value="Visual Strategy">Visual Strategy</option>
                  <option value="Brand Audit">Brand Audit</option>
                  <option value="Design System">Design System</option>
                  <option value="Other">Other</option>
                </select>
              </div>
              <div className="form-group">
                <label htmlFor="year">Year</label>
                <input type="number" id="year" name="year" value={formData.year} onChange={handleChange} min="2000" max="2100" />
              </div>
            </div>
            <div className="form-group">
              <label htmlFor="deliverables">Deliverables</label>
              <input type="text" id="deliverables" name="deliverables" value={formData.deliverables} onChange={handleChange} />
            </div>
            <div className="form-row">
              <div className="form-group">
                <label htmlFor="status">Status</label>
                <select id="status" name="status" value={formData.status} onChange={handleChange}>
                  <option value="published">Published</option>
                  <option value="draft">Draft</option>
                  <option value="archived">Archived</option>
                </select>
              </div>
              <div className="form-group">
                <label className="checkbox-label">
                  <input type="checkbox" name="featured" checked={formData.featured} onChange={handleChange} />
                  <span>Featured Project</span>
                </label>
              </div>
            </div>
          </div>

          <div className="form-section">
            <h2>Statement banner</h2>
            <div className="form-group">
              <label htmlFor="statement">Big banner headline</label>
              <input type="text" id="statement" name="statement" value={formData.statement} onChange={handleChange} />
            </div>
          </div>

          <div className="form-section">
            <h2>Palette</h2>
            <div className="palette-editor">
              {palette.map((swatch, i) => (
                <div className="palette-editor-row" key={i}>
                  <input type="color" value={swatch.hex} onChange={(e) => updateSwatch(i, 'hex', e.target.value)} />
                  <input type="text" value={swatch.name} onChange={(e) => updateSwatch(i, 'name', e.target.value)} placeholder="Colour name" />
                  <input type="text" value={swatch.hex} onChange={(e) => updateSwatch(i, 'hex', e.target.value)} placeholder="#000000" />
                  <button type="button" onClick={() => removeSwatch(i)} className="btn-remove-row">×</button>
                </div>
              ))}
              <button type="button" onClick={addSwatch} className="btn-add-row">+ Add swatch</button>
            </div>
          </div>

          <div className="form-section">
            <h2>Concept / story section</h2>
            <div className="form-group">
              <label htmlFor="concept_heading">Heading</label>
              <input type="text" id="concept_heading" name="concept_heading" value={formData.concept_heading} onChange={handleChange} />
            </div>
            <div className="form-group">
              <label htmlFor="concept_body">Body</label>
              <textarea id="concept_body" name="concept_body" value={formData.concept_body} onChange={handleChange} rows="4" />
            </div>
            <div className="form-group">
              <label htmlFor="concept-images">Concept images</label>
              <input type="file" id="concept-images" multiple accept="image/*" onChange={handleConceptUpload} disabled={uploading} className="file-input" />
            </div>
            {conceptImages.length > 0 && (
              <div className="image-preview-grid">
                {conceptImages.map((url, index) => (
                  <div key={url + index} className="image-preview">
                    <img src={url} alt={`Concept ${index + 1}`} />
                    <button type="button" onClick={() => removeConceptImage(index)} className="btn-remove-image">×</button>
                  </div>
                ))}
              </div>
            )}
          </div>

          <div className="form-section">
            <h2>Gallery images *</h2>
            <div className="form-group">
              <label htmlFor="gallery-images">Upload images</label>
              <input type="file" id="gallery-images" multiple accept="image/*" onChange={handleGalleryUpload} disabled={uploading} className="file-input" />
              {uploading && <p className="upload-status">Uploading images...</p>}
            </div>
            {galleryImages.length > 0 && (
              <div className="image-preview-grid">
                {galleryImages.map((img, index) => (
                  <div key={img.image_url + index} className="image-preview">
                    <img src={img.image_url} alt={`Preview ${index + 1}`} />
                    <input
                      type="text"
                      className="gallery-label-input"
                      value={img.gallery_label}
                      onChange={(e) => updateGalleryLabel(index, e.target.value)}
                      placeholder="Caption"
                    />
                    <button type="button" onClick={() => removeGalleryImage(index)} className="btn-remove-image">×</button>
                    {index === 0 && <span className="thumbnail-badge">Thumbnail</span>}
                  </div>
                ))}
              </div>
            )}
          </div>

          <div className="form-actions">
            <button type="button" onClick={() => navigate('/admin/projects')} className="btn-cancel" disabled={loading}>Cancel</button>
            <button type="submit" className="btn-submit" disabled={loading || uploading}>
              {loading ? 'Saving...' : 'Save Changes'}
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}

export default EditProject
