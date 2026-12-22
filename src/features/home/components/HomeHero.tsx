import { Link } from 'react-router-dom'
import { getTransformedImageUrl } from '../../shared/lib/imageTransform'
import { SectionEyebrow } from '../../../components/atoms/SectionEyebrow'
import type { HomeImage } from '../types/home-content'
import styles from './HomeHero.module.scss'

type HomeHeroProps = {
  eyebrow: string
  title: string
  description: string
  image?: HomeImage & {
    avifSrcSet?: string
    srcSet?: string
    webpSrcSet?: string
    sizes?: string
    width?: number
    height?: number
    priority?: boolean
  }
  ctaLabel: string
}

export function HomeHero({
  eyebrow,
  title,
  description,
  image,
  ctaLabel,
}: HomeHeroProps) {
  const transformedImage = image
    ? getTransformedImageUrl(image.src, { width: 1600, height: 1000, quality: 82 })
    : undefined
  const isTransformed = Boolean(image && transformedImage !== image.src)

  return (
    <section className={styles.hero}>
      <div className={styles.copyColumn}>
        <SectionEyebrow>{eyebrow}</SectionEyebrow>
        <h1>{title}</h1>
        <p>{description}</p>
        <Link className={styles.primaryLink} to="/tours">
          {ctaLabel}
        </Link>
      </div>

      <div className={styles.visualColumn}>
        {image ? (
          <picture className={styles.picture}>
            {!isTransformed && image.avifSrcSet ? (
              <source
                type="image/avif"
                srcSet={image.avifSrcSet}
                sizes={image.sizes}
              />
            ) : null}
            {!isTransformed && image.webpSrcSet ? (
              <source
                type="image/webp"
                srcSet={image.webpSrcSet}
                sizes={image.sizes}
              />
            ) : null}
            <img
              className={styles.image}
              src={transformedImage}
              srcSet={isTransformed ? undefined : image.srcSet}
              sizes={isTransformed ? undefined : image.sizes}
              alt={image.alt}
              width={image.width}
              height={image.height}
              loading={image.priority ? 'eager' : 'lazy'}
              fetchPriority={image.priority ? 'high' : 'auto'}
              decoding={image.priority ? 'sync' : 'async'}
            />
          </picture>
        ) : null}
        <div className={styles.overlay} />
      </div>
    </section>
  )
}
