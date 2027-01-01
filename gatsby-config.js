require("dotenv").config()

const sanityProjectId = process.env.SANITY_PROJECT_ID || "8ts0z0f2"
const sanityDataset = process.env.SANITY_DATASET || "site"

const plugins = [
  `gatsby-plugin-typescript`,
  `gatsby-plugin-preact`,
  `gatsby-plugin-react-helmet`,
  {
    resolve: `gatsby-source-filesystem`,
    options: {
      name: `images`,
      path: `${__dirname}/src/assets/images`,
    },
  },
  `gatsby-transformer-sharp`,
  `gatsby-plugin-sharp`,
  {
    resolve: `gatsby-plugin-manifest`,
    options: {
      name: `ben-eisenberg`,
      short_name: `Ben`,
      start_url: `/`,
      background_color: `#000000`,
      theme_color: `#000000`,
      display: `minimal-ui`,
      icon: `src/assets/images/favicon.png`,
    },
  },
  {
    resolve: "gatsby-plugin-module-resolver",
    options: {
      root: "./src",
      aliases: {
        "@components": "./components",
        "@atoms": "./atoms",
        "@assets": "./assets",
        "@helpers": "./helpers",
        "@data": "./data",
        static: {
          root: "./public",
          alias: "./static",
        },
      },
    },
  },
  `gatsby-plugin-offline`,
]

plugins.push({
  resolve: "gatsby-source-sanity",
  options: {
    projectId: sanityProjectId,
    dataset: sanityDataset,
    // Public pages build from src/data. Do not send SANITY_TOKEN: a stale
    // token in the Netlify environment makes schema fetch fail with
    // "Session not found".
    watchMode: process.env.NODE_ENV !== "production",
    overlayDraft: false,
  },
})

module.exports = {
  siteMetadata: {
    title: "Ben Eisenberg",
    titleTemplate: "%s | Ben Eisenberg",
    description: "Cloud engineer and consultant",
    url: "https://www.beneisenberg.nl",
    email: "ben@eisenberg.io",
    telNo: "+32 (0)472 62 40 93",
    github: "https://github.com/beniceberg",
    linkedIn: "https://www.linkedin.com/in/eisenberg-ben/",
    image: "src/assets/images/profile.jpg",
    author: "Ben Eisenberg",
  },
  plugins,
}
