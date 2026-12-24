// Le blog de Plouf : chaque article est un fichier Markdown de
// src/pages/plouf/blog/ qui utilise le gabarit PloufPost.
import type { JournalFrontmatter, JournalPost } from './journal';

const files = import.meta.glob<{ frontmatter: JournalFrontmatter; url: string }>('../pages/plouf/blog/*.md', { eager: true });

export const PLOUF_BLOG: JournalPost[] = Object.values(files)
	.map((f) => ({ ...f.frontmatter, href: `${f.url}/` }))
	.sort((a, b) => b.published.localeCompare(a.published));
