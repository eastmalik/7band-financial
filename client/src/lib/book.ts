/**
 * Details for "The American Money Tree".
 *
 * The book page reads from here. Published December 2026, sold on Amazon.
 */

export const BOOK_TITLE = "The American Money Tree";
export const BOOK_SUBTITLE = "An Owner's Guide to Indexed Universal Life Insurance";
export const BOOK_AUTHOR = "Malik East";

export const BOOK_COVER = "/manus-storage/american-money-tree-cover.png";

/** Shown under the title. */
export const BOOK_STATUS = "Available now on Amazon";

/** The book's Amazon page (every "Buy on Amazon" button). */
export const BOOK_BUY_URL = "https://www.amazon.com/dp/B0HWCJB25M";

/** The free digital copy (PDF), served from client/public/downloads. */
export const BOOK_PDF = "/downloads/The-American-Money-Tree-Malik-East.pdf";

/**
 * GoHighLevel form "7Band | Free Book - Digital Copy": name, email and a
 * captcha. On submit it opens /book-download, and a workflow emails the
 * PDF link. The page promises no drip campaign, so the workflow must not
 * add people to any nurture sequence.
 */
export const BOOK_FREE_FORM_ID = "1RGuibfZpKfG0POk6owo";
export const BOOK_FREE_FORM_URL = `https://api.leadconnectorhq.com/widget/form/${BOOK_FREE_FORM_ID}`;

/** The book's own description, from its title page. */
export const BOOK_PITCH =
  "What a high cash value life insurance policy is, how it works, what it " +
  "costs, what it can do for you, and what can go wrong.";

/**
 * The ten chapters, with the book's own titles. Each blurb follows the
 * book's "How to Read This Guide" summary of that chapter.
 */
export const BOOK_CHAPTERS: { n: number; title: string; blurb: string }[] = [
  { n: 1, title: "What Indexed Universal Life Insurance Is", blurb: "The two parts of every policy, one premium dollar followed all the way through, and why design decides the results." },
  { n: 2, title: "Is This Right for You?", blurb: "Who this product tends to fit, who it doesn't, and why term insurance is the better answer for a lot of people." },
  { n: 3, title: "How the Cash Value Grows", blurb: "How the index helps decide your interest: the floor, the cap and the participation rate, with real numbers." },
  { n: 4, title: "Putting Money In", blurb: "The minimum and the maximum, why a cash value policy is paid near the top, and the MEC line you don't want to cross." },
  { n: 5, title: "Getting Money Out", blurb: "Withdrawals versus loans, the two kinds of loans, and the one condition that keeps your loans tax-free." },
  { n: 6, title: "Riders", blurb: "Chronic and terminal illness riders, how they lower what your family gets later, and how to check which ones you have." },
  { n: 7, title: "What Can Go Wrong", blurb: "The troubleshooting chapter, and the most detailed one in the book on purpose." },
  { n: 8, title: "Care and Maintenance", blurb: "What to look at on your annual statement, and the one number to write down every year." },
  { n: 9, title: "Questions to Ask Before You Sign", blurb: "Fifteen questions you can take into any meeting with any agent, word for word." },
  { n: 10, title: "How Your Agent Is Paid", blurb: "Why a policy designed for cash value usually pays the agent less per premium dollar, and why you should always ask." },
];

/** Straight from Chapter 2, the book's own fit test. */
export const BOOK_GOOD_FIT = [
  "You have money you can put in consistently for a long time. Think ten years and up, not two or three.",
  "You already have emergency savings set aside somewhere you can get to quickly.",
  "If your employer offers a match on your retirement plan, you're already getting the full match.",
  "You actually need or want life insurance.",
  "You want a place for money that behaves differently from your other accounts, like a 401(k), TSP, or IRA.",
];

export const BOOK_POOR_FIT = [
  "Your budget is tight and the premium would be hard to keep up month after month.",
  "You might need the money back within the first several years.",
  "Someone is asking you to cash out a retirement account to pay for it.",
  "You're shopping only for the cheapest death benefit. Term insurance does that job for less money.",
  "You want guaranteed growth.",
  "You don't want to think about it again. This product needs a check-in at least once a year.",
];

/** From the book's Important Disclosures. */
export const BOOK_DISCLOSURE =
  "This guide is provided for general educational purposes only. It is not a " +
  "contract, an illustration, an offer, a solicitation, or a recommendation to " +
  "purchase any specific product. Indexed universal life is life insurance; all " +
  "guarantees are backed solely by the financial strength and claims-paying " +
  "ability of the issuing insurance company. Policies are not bank deposits, are " +
  "not FDIC insured, are not insured by any federal government agency, and are " +
  "not guaranteed by any bank or bank affiliate. Life insurance requires medical " +
  "and financial underwriting; coverage is not guaranteed. Malik East is licensed " +
  "to sell insurance only in Mississippi and Texas, and products are offered only " +
  "where he is licensed. Malik East · 7Band Financial Agency LLC · National " +
  "Producer Number 19744094.";
