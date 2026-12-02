import practiceArea from './practiceArea'
import attorney from './attorney'
import page from './page'
import newsPost from './newsPost'
import newsCategory from './newsCategory'
import video from './video'
import office from './office'
import caseResult from './caseResult'
import testimonial from './testimonial'
import faqItem from './faqItem'
import navigation from './singletons/navigation'
import siteSettings from './singletons/siteSettings'
import homepage from './singletons/homepage'
import blockContent from './objects/blockContent'
import imageWithAlt from './objects/imageWithAlt'
import link from './objects/link'
import seo from './objects/seo'
import ctaBox from './objects/ctaBox'
import closingBox from './objects/closingBox'
import testimonialsBlock from './objects/testimonialsBlock'
import youtubeVideo from './objects/youtubeVideo'

export const singletonTypes = ['navigation', 'siteSettings', 'homepage']

export const schemaTypes = [
  // Documents with their own page
  practiceArea,
  attorney,
  page,
  newsPost,
  newsCategory,
  video,
  // Documents shown inside other pages
  office,
  caseResult,
  testimonial,
  faqItem,
  // Singletons
  navigation,
  siteSettings,
  homepage,
  // Objects
  blockContent,
  imageWithAlt,
  link,
  seo,
  // Blocks inside rich text
  ctaBox,
  closingBox,
  testimonialsBlock,
  youtubeVideo,
]
