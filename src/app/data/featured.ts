import { structureImages } from './structure-images'
import { featureddata } from '@/app/types/featureddata'

export const FeaturedData: featureddata[] = structureImages.spaces.map(
  ({ heading, imgSrc }) => ({ heading, imgSrc })
)
