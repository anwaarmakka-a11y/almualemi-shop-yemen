import { useEffect, useState } from 'react'
import { supabase } from '../services/supabase.js'

export default function useProducts() {
  const [products, setProducts] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    let mounted = true
    async function load() {
      try {
        if (!supabase) {
          setProducts([])
          return
        }
        const { data, error: queryError } = await supabase
          .from('products')
          .select('*, product_images(*)')
          .eq('is_published', true)
          .order('created_at', { ascending: false })
        if (queryError) throw queryError
        if (mounted) setProducts(data || [])
      } catch (err) {
        if (mounted) setError(err.message)
      } finally {
        if (mounted) setLoading(false)
      }
    }
    load()
    return () => { mounted = false }
  }, [])

  return { products, loading, error }
}
