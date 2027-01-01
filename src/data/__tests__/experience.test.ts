import { experience } from "../experience"
import { certifications, education, profile } from "../profile"

describe("local CV data", () => {
  it("lists current Capgemini role first", () => {
    expect(experience[0].company).toEqual("Capgemini")
    expect(experience[0].end).toBeNull()
  })

  it("does not mark past roles as current", () => {
    const past = experience.filter(item => item.id !== "capgemini-2024")
    expect(past.every(item => item.end)).toBe(true)
  })

  it("keeps verified education and certifications", () => {
    expect(education[0].school).toEqual("Codeworks")
    expect(certifications.length).toBeGreaterThan(0)
  })

  it("uses the public LinkedIn profile URL", () => {
    expect(profile.linkedIn).toEqual(
      "https://www.linkedin.com/in/eisenberg-ben/"
    )
  })
})
