import { showcaseItems } from './showcase'
import { workdata } from '@/app/types/workdata'

export const WorkData: workdata[] = showcaseItems
  .filter((item) => item.category === 'team')
  .map(({ title, subtitle, imgSrc }) => ({
    name: title,
    profession: subtitle,
    imgSrc,
  }))
