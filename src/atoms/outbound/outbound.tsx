import React, { FunctionComponent, ReactNode } from "react"

type OutboundProps = {
  href: string
  title?: string
  className?: string
  children: ReactNode
}

const isExternal = (href: string) =>
  href.startsWith("http://") || href.startsWith("https://")

const Outbound: FunctionComponent<OutboundProps> = ({
  href,
  title,
  className,
  children,
}) => {
  const external = isExternal(href)
  return (
    <a
      href={href}
      title={title}
      className={className}
      target={external ? "_blank" : undefined}
      rel={external ? "noopener noreferrer" : undefined}
    >
      {children}
    </a>
  )
}

export default Outbound
