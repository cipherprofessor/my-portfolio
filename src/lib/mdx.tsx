import { compileMDX } from 'next-mdx-remote/rsc'
import rehypeSlug from 'rehype-slug'
import rehypeAutolinkHeadings from 'rehype-autolink-headings'
import remarkGfm from 'remark-gfm'
import { codeToHtml } from 'shiki'

/**
 * Custom code block component with syntax highlighting using Shiki
 */
async function Code({ children, className, ...props }: any) {
  const match = /language-(\w+)/.exec(className || '')
  const language = match ? match[1] : 'text'
  const code = String(children).replace(/\n$/, '')

  try {
    const html = await codeToHtml(code, {
      lang: language,
      theme: 'github-dark',
    })

    return <div dangerouslySetInnerHTML={{ __html: html }} className="my-6 overflow-x-auto" />
  } catch (error) {
    // Fallback to plain code block if highlighting fails
    return (
      <pre className={className} {...props}>
        <code>{children}</code>
      </pre>
    )
  }
}

/**
 * Custom MDX components
 */
const components = {
  h1: (props: any) => (
    <h1 className="mb-6 mt-8 font-display text-4xl text-ctf-primary" {...props} />
  ),
  h2: (props: any) => (
    <h2 className="mb-4 mt-8 font-display text-3xl text-ctf-secondary" {...props} />
  ),
  h3: (props: any) => (
    <h3 className="mb-3 mt-6 font-display text-2xl text-fg" {...props} />
  ),
  h4: (props: any) => (
    <h4 className="mb-2 mt-4 font-display text-xl text-fg" {...props} />
  ),
  p: (props: any) => <p className="mb-4 leading-relaxed text-fg-muted" {...props} />,
  a: (props: any) => (
    <a
      className="text-ctf-primary hover:text-ctf-secondary underline transition-colors"
      target="_blank"
      rel="noopener noreferrer"
      {...props}
    />
  ),
  ul: (props: any) => <ul className="mb-4 ml-6 list-disc space-y-2 text-fg-muted" {...props} />,
  ol: (props: any) => (
    <ol className="mb-4 ml-6 list-decimal space-y-2 text-fg-muted" {...props} />
  ),
  li: (props: any) => <li className="leading-relaxed" {...props} />,
  blockquote: (props: any) => (
    <blockquote
      className="my-6 border-l-4 border-ctf-primary bg-ctf-primary/5 pl-6 py-2 italic text-fg"
      {...props}
    />
  ),
  code: Code,
  pre: (props: any) => (
    <pre
      className="my-6 overflow-x-auto rounded-lg border border-line bg-dark-elevated p-4 text-sm"
      {...props}
    />
  ),
  table: (props: any) => (
    <div className="my-6 overflow-x-auto">
      <table className="w-full border-collapse text-sm" {...props} />
    </div>
  ),
  th: (props: any) => (
    <th
      className="border border-line bg-dark-elevated px-4 py-2 text-left font-display text-ctf-primary"
      {...props}
    />
  ),
  td: (props: any) => (
    <td className="border border-line px-4 py-2 text-fg-muted" {...props} />
  ),
  img: (props: any) => (
    <img className="my-6 rounded-lg border border-line" alt={props.alt || ''} {...props} />
  ),
  hr: (props: any) => <hr className="my-8 border-line" {...props} />,
}

/**
 * Render MDX content with custom components and plugins
 */
export async function renderMDX(content: string) {
  const { content: mdxContent } = await compileMDX({
    source: content,
    components,
    options: {
      parseFrontmatter: false,
      mdxOptions: {
        remarkPlugins: [remarkGfm],
        rehypePlugins: [
          rehypeSlug,
          [
            rehypeAutolinkHeadings,
            {
              behavior: 'wrap',
              properties: {
                className: ['anchor'],
              },
            },
          ],
        ],
      },
    },
  })

  return mdxContent
}
