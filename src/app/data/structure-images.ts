const base = '/images-place'

export const allPhotos = [
  `${base}/DSC03624.webp`,
  `${base}/DSC03625.webp`,
  `${base}/DSC03633.webp`,
  `${base}/DSC03646.webp`,
  `${base}/DSC03678.webp`,
  `${base}/DSC03695.webp`,
  `${base}/DSC03725.webp`,
  `${base}/DSC03738.webp`,
  `${base}/DSC03754.webp`,
  `${base}/DSC03788.webp`,
] as const

export const structureImages = {
  hero: allPhotos[0],
  digital: allPhotos[1],
  dedicated: allPhotos[2],
  beliefs: {
    values: allPhotos[3],
    nature: allPhotos[4],
  },
  spaces: [
    { heading: 'Camera Singola', imgSrc: allPhotos[5] },
    { heading: 'Sala da Pranzo', imgSrc: allPhotos[6] },
    { heading: 'Giardino Privato', imgSrc: allPhotos[7] },
    { heading: 'Area Relax', imgSrc: allPhotos[8] },
  ],
  team: allPhotos[9],
  gallery: [allPhotos[5], allPhotos[6], allPhotos[7], allPhotos[8]],
  articles: [
    allPhotos[3],
    allPhotos[4],
    allPhotos[9],
    allPhotos[5],
    allPhotos[6],
    allPhotos[8],
  ],
  workStaff: [
    allPhotos[0],
    allPhotos[1],
    allPhotos[2],
    allPhotos[3],
    allPhotos[4],
    allPhotos[5],
  ],
  testimonialPhotos: [
    allPhotos[6],
    allPhotos[7],
    allPhotos[8],
    allPhotos[9],
    allPhotos[3],
    allPhotos[4],
  ],
} as const
