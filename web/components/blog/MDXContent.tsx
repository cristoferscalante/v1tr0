"use client"

import * as React from "react"
import { useState, type ReactNode, type FC, type HTMLAttributes } from "react"
import ReactMarkdown from "react-markdown"
import remarkGfm from "remark-gfm"
import rehypeRaw from "rehype-raw"
import rehypeSlug from "rehype-slug"
import { Prism as SyntaxHighlighter } from "react-syntax-highlighter"
import { vscDarkPlus } from "react-syntax-highlighter/dist/cjs/styles/prism"
import Image, { type ImageProps } from "next/image"
import Link from "next/link"
import { Copy, Check } from "lucide-react"
import { slugify } from "@/lib/utils"

interface MDXContentProps {
  content: string
}

function CopyButton({ text }: { text: string }) {
  const [isCopied, setIsCopied] = useState(false)

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(text)
      setIsCopied(true)
      setTimeout(() => setIsCopied(false), 2000)
    } catch (error) {
      console.error("Error al copiar el texto:", error)
    }
  }

  return (
    <button
      type="button"
      onClick={copy}
      className="inline-flex items-center gap-1.5 rounded-md border border-white/[0.08] bg-white/[0.04] px-2.5 py-1 text-xs font-medium text-[#b8c7c6] transition-colors hover:border-mint/40 hover:text-mint"
      aria-label="Copiar código"
      title="Copiar código"
    >
      {isCopied ? (
        <>
          <Check className="h-3.5 w-3.5 text-mint" />
          <span className="text-mint">Copiado</span>
        </>
      ) : (
        <>
          <Copy className="h-3.5 w-3.5" />
          <span>Copiar</span>
        </>
      )}
    </button>
  )
}

type MDXImageProps = {
  src?: string | Blob | undefined
  alt?: string | undefined
  width?: string | number | undefined
  height?: string | number | undefined
} & Omit<ImageProps, "src" | "alt" | "width" | "height">

interface CodeBlockProps extends HTMLAttributes<HTMLElement> {
  inline?: boolean
  className?: string | undefined
  children?: ReactNode
}

const CodeBlock: FC<CodeBlockProps> = ({ inline, className, children, ...props }) => {
  const codeText = String(children ?? "").replace(/\n$/, "")
  const match = /language-(\w+)/.exec(className || "")
  const language = match ? match[1] : ""

  // En react-markdown v9 `inline` ya no siempre viene definido:
  // si no tiene clase `language-*` ni saltos de línea, es código en línea.
  const isInline = inline === true || (!match && !codeText.includes("\n"))

  if (isInline) {
    return (
      <code
        className="rounded-md border border-white/[0.09] bg-white/[0.06] px-1.5 py-0.5 font-mono text-[0.875em] text-mint"
        {...props}
      >
        {children}
      </code>
    )
  }

  const isPlainText = !language || language === "text" || language === "txt" || language === "plaintext"

  return (
    <div className="my-7 overflow-hidden rounded-xl border border-white/[0.09] bg-[#101315] shadow-lg shadow-black/25">
      <div className="flex items-center justify-between border-b border-white/[0.07] bg-white/[0.025] px-4 py-2">
        <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#839695]">
          {isPlainText ? "Esquema" : language}
        </span>
        <CopyButton text={codeText} />
      </div>

      {isPlainText ? (
        <pre className="m-0 overflow-x-auto p-4 sm:p-5 font-mono text-[13px] leading-[1.7] text-[#d6e2e1]">
          <code>{codeText}</code>
        </pre>
      ) : (
        <div className="overflow-x-auto">
          <SyntaxHighlighter
            language={language}
            style={vscDarkPlus}
            className="!m-0 !bg-transparent"
            showLineNumbers
            customStyle={{
              margin: 0,
              padding: "1.15rem 1rem",
              fontSize: "0.85rem",
              lineHeight: "1.65",
              background: "transparent",
            }}
          >
            {codeText}
          </SyntaxHighlighter>
        </div>
      )}
    </div>
  )
}

/** Extrae texto plano recursivamente para generar IDs estables en encabezados. */
function extractText(node: ReactNode): string {
  if (typeof node === "string" || typeof node === "number") {
    return String(node)
  }
  if (Array.isArray(node)) {
    return node.map(extractText).join("")
  }
  if (React.isValidElement<{ children?: ReactNode }>(node)) {
    return extractText(node.props.children)
  }
  return ""
}

export function MDXContent({ content }: MDXContentProps) {
  return (
    <div className="blog-article-content">
      <ReactMarkdown
        remarkPlugins={[remarkGfm]}
        rehypePlugins={[rehypeRaw, rehypeSlug]}
        components={{
          h1: ({ children, ...props }) => {
            const id = slugify(extractText(children))
            return (
              <h1
                id={id}
                data-section="1"
                className="mt-12 mb-5 text-3xl font-bold tracking-tight text-[#f2f7f6] scroll-mt-28"
                {...props}
              >
                {children}
              </h1>
            )
          },
          h2: ({ children, ...props }) => {
            const id = slugify(extractText(children))
            return (
              <h2
                id={id}
                data-section="2"
                className="mt-14 mb-5 border-b border-white/[0.08] pb-3 text-2xl sm:text-[1.65rem] font-bold tracking-tight text-[#f2f7f6] scroll-mt-28 leading-snug"
                {...props}
              >
                {children}
              </h2>
            )
          },
          h3: ({ children, ...props }) => {
            const id = slugify(extractText(children))
            return (
              <h3
                id={id}
                data-section="3"
                className="mt-9 mb-3.5 text-xl font-semibold tracking-tight text-[#e6f0ef] scroll-mt-28 leading-snug"
                {...props}
              >
                {children}
              </h3>
            )
          },
          h4: ({ children, ...props }) => {
            const id = slugify(extractText(children))
            return (
              <h4
                id={id}
                data-section="4"
                className="mt-7 mb-2.5 text-lg font-semibold text-[#dce8e7] scroll-mt-28"
                {...props}
              >
                {children}
              </h4>
            )
          },
          p: ({ children, ...props }) => {
            const childrenArray = React.Children.toArray(children)
            const hasOnlyImage =
              childrenArray.length === 1 &&
              React.isValidElement(childrenArray[0]) &&
              childrenArray[0].type === "img"

            if (hasOnlyImage && React.isValidElement(childrenArray[0])) {
              const imgElement = childrenArray[0] as React.ReactElement<MDXImageProps>
              const { src, alt } = imgElement.props
              const srcString =
                src instanceof Blob
                  ? URL.createObjectURL(src)
                  : src || "/imagenes/icons/svg/placeholder.svg"

              return (
                <figure className="my-8">
                  <div className="overflow-hidden rounded-xl border border-white/[0.09] bg-[#0c0f10] shadow-lg shadow-black/25">
                    <Image
                      src={srcString}
                      alt={alt || ""}
                      width={1200}
                      height={630}
                      className="w-full h-auto"
                    />
                  </div>
                  {alt && (
                    <figcaption className="mt-2.5 text-center text-xs leading-relaxed text-[#839695]">
                      {alt}
                    </figcaption>
                  )}
                </figure>
              )
            }

            return (
              <p className="mb-6 text-[1.0625rem] leading-[1.82] text-[#c5d1d0]" {...props}>
                {children}
              </p>
            )
          },
          strong: ({ children, ...props }) => (
            <strong className="font-semibold text-[#f2f7f6]" {...props}>
              {children}
            </strong>
          ),
          em: ({ children, ...props }) => (
            <em className="italic text-[#dce7e6]" {...props}>
              {children}
            </em>
          ),
          a: ({ href, ...props }) => {
            const filteredProps = Object.fromEntries(
              Object.entries(props).filter(([, value]) => value !== undefined),
            )
            const isExternal = href?.startsWith("http")
            return (
              <Link
                href={href || "#"}
                {...(isExternal ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                className="font-medium text-mint underline decoration-mint/35 underline-offset-4 transition-colors duration-200 hover:text-[#66ffea] hover:decoration-mint"
                {...filteredProps}
              />
            )
          },
          ul: ({ ...props }) => (
            <ul
              className="my-6 ml-5 list-disc space-y-2.5 text-[1.0625rem] leading-[1.78] text-[#c5d1d0] marker:text-mint/80"
              {...props}
            />
          ),
          ol: ({ ...props }) => (
            <ol
              className="my-6 ml-5 list-decimal space-y-2.5 text-[1.0625rem] leading-[1.78] text-[#c5d1d0] marker:font-mono marker:text-sm marker:text-mint/80"
              {...props}
            />
          ),
          li: ({ ...props }) => <li className="pl-1.5" {...props} />,
          blockquote: ({ ...props }) => (
            <blockquote
              className="my-7 rounded-r-xl border-l-2 border-mint bg-white/[0.03] py-4 pl-5 pr-5 text-[1.02rem] leading-relaxed text-[#d4dfde] italic [&>p:last-child]:mb-0"
              {...props}
            />
          ),
          hr: () => (
            <hr className="my-12 h-px border-0 bg-gradient-to-r from-transparent via-white/15 to-transparent" />
          ),
          table: ({ children, ...props }) => (
            <div className="my-8 w-full overflow-x-auto rounded-xl border border-white/[0.09] bg-[#131618]/90 shadow-lg shadow-black/20 scrollbar-thin">
              <table className="w-full min-w-[600px] border-collapse text-left text-sm" {...props}>
                {children}
              </table>
            </div>
          ),
          thead: ({ children, ...props }) => (
            <thead className="border-b border-white/[0.09] bg-white/[0.04]" {...props}>
              {children}
            </thead>
          ),
          tbody: ({ children, ...props }) => (
            <tbody className="divide-y divide-white/[0.06]" {...props}>
              {children}
            </tbody>
          ),
          tr: ({ children, ...props }) => (
            <tr className="transition-colors hover:bg-white/[0.025]" {...props}>
              {children}
            </tr>
          ),
          th: ({ children, ...props }) => (
            <th
              className="px-4 py-3.5 text-[11.5px] font-semibold uppercase tracking-[0.08em] text-[#e8f1f0]"
              {...props}
            >
              {children}
            </th>
          ),
          td: ({ children, ...props }) => (
            <td className="px-4 py-3.5 align-top leading-relaxed text-[#c5d1d0]" {...props}>
              {children}
            </td>
          ),
          img: ({ src, alt, ...props }: MDXImageProps) => {
            const numericWidth = props.width ? Number(props.width) : 1200
            const numericHeight = props.height ? Number(props.height) : 630
            const srcString =
              src instanceof Blob
                ? URL.createObjectURL(src)
                : src || "/imagenes/icons/svg/placeholder.svg"
            const filteredProps = Object.fromEntries(
              Object.entries(props).filter(([, value]) => value !== undefined),
            )
            return (
              <Image
                {...filteredProps}
                src={srcString}
                alt={alt || ""}
                width={numericWidth}
                height={numericHeight}
                className="my-6 w-full h-auto rounded-xl border border-white/[0.09] shadow-lg shadow-black/25"
              />
            )
          },
          pre: ({ children }) => <>{children}</>,
          code: CodeBlock,
        }}
      >
        {content}
      </ReactMarkdown>
    </div>
  )
}
