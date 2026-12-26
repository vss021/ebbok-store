import daylightShelf from '../assets/daylight-shelf.webp';
import youngReader from '../assets/young-reader.webp';
import { Page } from '../components/layout/Page.jsx';
import { buttonClass } from '../components/ui/buttonClass.js';
import { PageHeader } from '../components/ui/PageHeader.jsx';

const PHOTO = 'aspect-[4/3] w-full rounded-lg object-cover';

export default function AboutPage() {
  return (
    <Page>
      <PageHeader title="About us">A small online bookstore for people who still like a full shelf.</PageHeader>
      <div className="space-y-16">
        <section className="grid items-center gap-8 md:grid-cols-2 md:gap-14">
          <img src={youngReader} alt="A child reading a green book in front of tall bookshelves" width="640" height="640" className={PHOTO} />
          <div>
            <h2 className="text-3xl font-extrabold">Our mission</h2>
            <p className="mt-4 max-w-prose font-serif text-xl leading-relaxed">
              We want finding a good book to be easy, whichever language you read in. Our goal is to put stories and
              knowledge within reach of more people.
            </p>
          </div>
        </section>
        <section className="grid items-center gap-8 md:grid-cols-2 md:gap-14">
          <img src={daylightShelf} alt="Old leather-bound books standing on a pale shelf" width="640" height="640" loading="lazy" className={`${PHOTO} object-bottom md:order-2`} />
          <div>
            <h2 className="text-3xl font-extrabold">Get in touch</h2>
            <p className="mt-4 max-w-prose font-serif text-xl leading-relaxed">
              Have a question, or want to work together? Write to us and we will read it.
            </p>
            <a href="https://www.linkedin.com/in/vijay-singh-saud/" target="_blank" rel="noopener noreferrer" className={buttonClass('primary', 'mt-6')}>
              Contact us on LinkedIn
            </a>
          </div>
        </section>
      </div>
    </Page>
  );
}
