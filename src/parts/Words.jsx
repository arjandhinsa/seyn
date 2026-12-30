// Shows a sentence from src/content/. *Stars* become italics, [words](address) become a link.
export function Words({ children }) {
  return children.split(/(\*[^*]+\*|\[[^\]]+\]\([^)]+\))/).map((part, i) => {
    if (part.startsWith('*')) return <em key={i}>{part.slice(1, -1)}</em>
    const link = part.match(/^\[([^\]]+)\]\(([^)]+)\)$/)
    if (link) return <a key={i} href={link[2]}>{link[1]}</a>
    return part
  })
}

/** The same sentence with no italics or links, for titles and descriptions. */
export const plain = (words) => words.replace(/\[([^\]]+)\]\([^)]+\)/g, '$1').replaceAll('*', '')
