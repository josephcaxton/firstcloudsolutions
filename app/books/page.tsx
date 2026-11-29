import type { Metadata } from 'next'
import Image from 'next/image'
import Nav from '@/components/Nav'
import Footer from '@/components/Footer'
import { getAllBooks } from '@/lib/books'

export const metadata: Metadata = {
  title: 'Books | First Cloud Solutions',
  description: 'Books by Joseph Caxton-Idowu, available on Amazon.',
}

export default function BooksPage() {
  const books = getAllBooks()
  return (
    <>
      <Nav />

      <section style={{
        padding: 'clamp(5rem, 10vw, 8rem) 0 clamp(3rem, 6vw, 5rem)',
        background: 'var(--paper)',
      }}>
        <div className="container">
          <div style={{ marginBottom: '3.5rem' }}>
            <p className="section-tag">Books</p>
            <h1 className="section-title">
              Books on <em>Amazon</em>
            </h1>
          </div>

          {books.length === 0 && (
            <p style={{ color: 'var(--ink-2)' }}>Books coming soon.</p>
          )}

          <div>
            {books.map((book, index) => (
              <article
                key={book.amazonUrl}
                style={{
                  display: 'grid',
                  gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
                  gap: '2rem',
                  padding: '2.5rem 0',
                  borderTop: '1px solid var(--paper-2)',
                  borderBottom: index === books.length - 1 ? '1px solid var(--paper-2)' : 'none',
                }}
              >
                <a
                  href={book.amazonUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{ maxWidth: '240px' }}
                >
                  <Image
                    src={book.image}
                    alt={`Cover of ${book.title}`}
                    width={240}
                    height={360}
                    style={{ width: '100%', height: 'auto', borderRadius: 'var(--radius-sm)' }}
                  />
                </a>

                <div style={{ gridColumn: 'span 2' }}>
                  <span style={{ fontSize: '0.8rem', color: 'var(--ink-3)' }}>
                    {new Date(book.releaseDate).toLocaleDateString('en-GB', {
                      month: 'long',
                      year: 'numeric',
                    })}
                  </span>
                  <h2 style={{
                    fontFamily: 'var(--ff-display)',
                    fontSize: 'clamp(1.2rem, 2vw, 1.5rem)',
                    fontWeight: 300,
                    letterSpacing: '-0.02em',
                    lineHeight: 1.2,
                    color: 'var(--ink)',
                    margin: '0.5rem 0 0.8rem',
                  }}>
                    {book.title}
                  </h2>
                  <p style={{
                    fontSize: '0.9rem',
                    color: 'var(--ink-2)',
                    lineHeight: 1.7,
                    maxWidth: '620px',
                    whiteSpace: 'pre-line',
                  }}>
                    {book.preface}
                  </p>
                  <a
                    href={book.amazonUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    style={{
                      display: 'inline-block',
                      marginTop: '1rem',
                      fontSize: '0.85rem',
                      fontWeight: 500,
                      color: 'var(--accent)',
                      textDecoration: 'none',
                    }}
                  >
                    View on Amazon →
                  </a>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </>
  )
}
