import ohMyGitImage from "@assets/images/oh-my-git.png"

export type BlogPost = {
  slug: string
  title: string
  excerpt: string
  publishedAt: string
  language: string
  image: string
  imageAlt: string
}

export const posts: BlogPost[] = [
  {
    slug: "oh-my-git",
    title: "Oh my Git",
    excerpt: "Just a few tips on keeping your Git workflow clean",
    publishedAt: "2020/06",
    language: "en",
    image: ohMyGitImage,
    imageAlt: "Oh my Git illustration",
  },
]
