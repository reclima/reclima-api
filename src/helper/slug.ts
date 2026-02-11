import slugify from "slugify";

export default function generateSlug(text: string): string {
  return slugify(text, { lower: true, trim: true })
}