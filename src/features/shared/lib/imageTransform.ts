import { getApiBaseUrl } from '../../../services/http'

const DEFAULT_TRANSFORM = { width: 1200, height: 900, quality: 78 }

export function getTransformedImageUrl(
  source: string,
  dimensions: { width?: number; height?: number; quality?: number } = {},
) {
  const supabaseUrl = import.meta.env.VITE_SUPABASE_URL?.trim()
  if (!supabaseUrl) return source

  try {
    const imageUrl = new URL(source)
    const configuredSupabaseUrl = new URL(supabaseUrl)
    if (imageUrl.origin !== configuredSupabaseUrl.origin) return source

    const match = imageUrl.pathname.match(/^\/storage\/v1\/object\/public\/[^/]+\/(.+)$/)
    if (!match?.[1]) return source

    const path = match[1].split('/').map((part) => decodeURIComponent(part)).join('/')
    const transformUrl = new URL('/api/images/transform', getApiBaseUrl())
    transformUrl.searchParams.set('path', path)
    transformUrl.searchParams.set('width', String(dimensions.width ?? DEFAULT_TRANSFORM.width))
    transformUrl.searchParams.set('height', String(dimensions.height ?? DEFAULT_TRANSFORM.height))
    transformUrl.searchParams.set('quality', String(dimensions.quality ?? DEFAULT_TRANSFORM.quality))
    return transformUrl.toString()
  } catch {
    return source
  }
}
