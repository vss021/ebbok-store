const CLOTHS = 7;

const hash = (text) => [...text].reduce((sum, char) => (sum * 31 + char.codePointAt(0)) >>> 0, 7);

/** Each title always gets the same cloth colour, wherever the book appears. */
export const clothOf = (title = '') => `cloth-${hash(title) % CLOTHS}`;

/** A steady height between 70% and 100%, so a shelf looks like real books. */
export const spineHeight = (title = '') => 70 + ((hash(`${title}|height`) >>> 3) % 31);
