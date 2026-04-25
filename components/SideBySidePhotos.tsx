import Image from 'next/image'

interface PhotoProps {
  src: string
  alt: string
}

type PhotoSize = 'sm' | 'md' | 'lg'

const sizeMap: Record<PhotoSize, { classes: string; sizesAttr: string }> = {
  sm: { classes: 'w-28 sm:w-32',  sizesAttr: '(max-width: 640px) 112px, 128px' },
  md: { classes: 'w-40 sm:w-48',  sizesAttr: '(max-width: 640px) 160px, 192px' },
  lg: { classes: 'w-52 sm:w-64',  sizesAttr: '(max-width: 640px) 208px, 256px' },
}

interface SideBySidePhotosProps {
  left: PhotoProps
  right: PhotoProps
  size?: PhotoSize
  className?: string
  priority?: boolean
}

export default function SideBySidePhotos({
  left,
  right,
  size = 'md',
  className = '',
  priority = false,
}: SideBySidePhotosProps) {
  const { classes, sizesAttr } = sizeMap[size]

  return (
    <div className={`flex ${className}`}>
      <div
        className={`relative ${classes} aspect-[3/4]`}
        style={{
          clipPath: 'polygon(0 0, calc(100% - 32px) 0, 100% 100%, 0 100%)',
        }}
      >
        <Image
          src={left.src}
          alt={left.alt}
          fill
          sizes={sizesAttr}
          className="object-cover rounded-l-[15px]"
          priority={priority}
        />
      </div>
      <div
        className={`relative ${classes} aspect-[3/4] -ml-8`}
        style={{
          clipPath: 'polygon(0 0, 100% 0, 100% 100%, 32px 100%)',
        }}
      >
        <Image
          src={right.src}
          alt={right.alt}
          fill
          sizes={sizesAttr}
          className="object-cover rounded-r-[15px]"
          priority={priority}
        />
      </div>
    </div>
  )
}
