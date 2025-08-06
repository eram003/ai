import type React from "react"
import "./globals.css"

export const metadata = {
  title: "eram003 | Portfolio",
  description: "EEE Student at BRAC University",
    generator: 'v0.dev'
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <head>
        <link rel="icon" href="https://imgur.com/jfhUvHu.png" />
      </head>
      <body>{children}</body>
    </html>
  )
}
