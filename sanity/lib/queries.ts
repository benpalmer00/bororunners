import { groq } from "next-sanity";

export const sessionsQuery = groq`*[_type == "session" && isActive == true] | order(order asc)`;

export const eventsQuery = groq`*[_type == "event" && !isPast] | order(date asc)`;

export const pastEventsQuery = groq`*[_type == "event" && isPast] | order(date desc)`;

export const galleryImagesQuery = groq`*[_type == "galleryImage"] | order(dateTaken desc)`;

export const featuredGalleryImagesQuery = groq`*[_type == "galleryImage" && featured == true] | order(dateTaken desc)[0...6]`;

export const optimiseHeroVideoQuery = groq`*[_type == "optimiseMedia" && mediaType == "Video" && isHeroVideo == true][0]{
  title,
  "videoUrl": video.asset->url,
  poster
}`;

export const optimiseMediaQuery = groq`*[_type == "optimiseMedia" && isHeroVideo != true] | order(order asc, _createdAt desc){
  _id,
  title,
  mediaType,
  image,
  "videoUrl": video.asset->url,
  poster
}`;

export const teamMembersQuery = groq`*[_type == "teamMember"] | order(order asc)`;

export const merchandiseQuery = groq`*[_type == "merchandiseItem" && isAvailable == true]{
  _id,
  name,
  photo,
  description,
  price,
  sizes,
  url,
  isAvailable
}`;

export const sponsorsQuery = groq`*[_type == "sponsor"] | order(order asc)`;

export const siteSettingsQuery = groq`*[_type == "siteSettings"][0]`;

export const allEventsWithSignUpQuery = groq`*[_type == "event"] | order(isPast asc, date asc){
  _id,
  title,
  date,
  location,
  description,
  entryUrl,
  facebookEventUrl,
  featuredImage,
  signUpEnabled,
  isPast
}`;
