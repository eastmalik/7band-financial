/*
 * /book-download — where the free-copy form sends people after they submit.
 * Kept out of Google (robots.txt, no sitemap entry) and out of llms.txt.
 */
import { Link } from "wouter";
import { ArrowRight, Download, ShoppingCart } from "lucide-react";
import { BOOKING_URL } from "@/lib/links";
import { BOOK_AUTHOR, BOOK_BUY_URL, BOOK_COVER, BOOK_DISCLOSURE, BOOK_PDF, BOOK_TITLE } from "@/lib/book";

export default function SimpleBookDownload() {
  return (
    <div className="min-h-screen bg-[#edf5ff] text-[#0b1f3a]">
      <header className="border-b border-[#dbe7f5] bg-white px-5 py-5 sm:px-7">
        <div className="mx-auto flex max-w-6xl items-center justify-between">
          <Link href="/" className="font-display text-lg font-black">7Band Financial</Link>
          <Link href="/the-book" className="font-tactical text-xs font-bold uppercase tracking-[0.12em] text-[#425b78] hover:text-[#2563eb]">
            Back to the book
          </Link>
        </div>
      </header>

      <main className="px-5 py-16 sm:px-7 lg:py-24">
        <div className="mx-auto grid max-w-5xl items-center gap-12 lg:grid-cols-[0.7fr_1.3fr]">
          <div className="mx-auto w-full max-w-[16rem] border border-[#dbe7f5] bg-white p-2 shadow-[0_14px_34px_rgba(11,31,58,0.1)]">
            <img src={BOOK_COVER} alt={`${BOOK_TITLE} — book cover`} className="w-full object-contain" />
          </div>
          <div>
            <div className="mb-5 inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.16em] text-[#2563eb]">
              <span className="h-px w-7 bg-[#b8892e]" /> Free digital copy
            </div>
            <h1 className="font-display text-4xl font-black leading-[1.05] sm:text-5xl">Your copy is ready</h1>
            <p className="mt-5 max-w-xl font-body text-lg leading-relaxed text-[#526b86]">
              Thanks for reading {BOOK_TITLE} by {BOOK_AUTHOR}. Download the PDF below. I've also emailed you the
              link, so you have it later.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <a href={BOOK_PDF} download className="inline-flex items-center justify-center gap-2 bg-[#0b1f3a] px-6 py-4 font-tactical text-sm font-bold uppercase tracking-[0.12em] text-white transition-colors hover:bg-[#2563eb]">
                <Download size={16} /> Download the PDF
              </a>
              <a href={BOOK_BUY_URL} target="_blank" rel="noopener noreferrer" className="inline-flex items-center justify-center gap-2 border border-[#91a8c0] bg-white px-6 py-4 font-tactical text-sm font-bold uppercase tracking-[0.12em] text-[#0b1f3a] transition-colors hover:border-[#2563eb]">
                <ShoppingCart size={16} /> Paperback on Amazon
              </a>
            </div>
            <p className="mt-8 font-body text-[#526b86]">
              Questions the book raises?{" "}
              <a href={BOOKING_URL} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 font-bold text-[#2563eb] underline-offset-4 hover:underline">
                Book a free 30-minute strategy session with Malik <ArrowRight size={14} />
              </a>
            </p>
          </div>
        </div>
        <p className="mx-auto mt-16 max-w-4xl font-body text-[13px] leading-relaxed text-[#7b90a8]">{BOOK_DISCLOSURE}</p>
      </main>
    </div>
  );
}
