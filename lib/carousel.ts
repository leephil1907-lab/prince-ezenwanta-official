/**
 * Hero carousel slides — the artist's own event photography, restored and
 * colour-graded by scripts/process-photos.py.
 *
 * Rendered as plain <picture> sources rather than next/image: the hero is
 * full-bleed, so pre-sized files avoid 3840px variants at request time and
 * keep decoder memory flat on phones. Only three frames mount at once.
 *
 * Do not hand-edit the paths without re-running the script.
 */

export type HeroSlide = {
  slug: string;
  title: string;
  caption: string;
  wide: string;
  wideSm: string;
  tall: string;
  objectPosition: string;
  width: number;
  height: number;
  lqip: string;
  /** Where the whole slide points, when it is an announcement rather than a photo. */
  href?: string;
  /** True for the drawn announcement cards, which must not be cropped or zoomed. */
  poster?: boolean;
};

export const HERO_SLIDES: HeroSlide[] = [
  {
    slug: "hero-01",
    title: "The spray of blessing",
    caption: "Money thrown in celebration while the dancers hold the circle.",
    wide: "/images/carousel/hero-01-wide.webp",
    wideSm: "/images/carousel/hero-01-wide-sm.webp",
    tall: "/images/carousel/hero-01-tall.webp",
    objectPosition: "50% 8%",
    width: 1920,
    height: 1080,
    lqip: "data:image/jpeg;base64,/9j/4AAQSkZJRgABAQAAAQABAAD/2wBDABMNDhEODBMRDxEVFBMXHTAfHRoaHToqLCMwRT1JR0Q9Q0FMVm1dTFFoUkFDX4JgaHF1e3x7SlyGkIV3j214e3b/2wBDARQVFR0ZHTgfHzh2T0NPdnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnb/wAARCAAOABgDASIAAhEBAxEB/8QAHwAAAQUBAQEBAQEAAAAAAAAAAAECAwQFBgcICQoL/8QAtRAAAgEDAwIEAwUFBAQAAAF9AQIDAAQRBRIhMUEGE1FhByJxFDKBkaEII0KxwRVS0fAkM2JyggkKFhcYGRolJicoKSo0NTY3ODk6Q0RFRkdISUpTVFVWV1hZWmNkZWZnaGlqc3R1dnd4eXqDhIWGh4iJipKTlJWWl5iZmqKjpKWmp6ipqrKztLW2t7i5usLDxMXGx8jJytLT1NXW19jZ2uHi4+Tl5ufo6erx8vP09fb3+Pn6/8QAHwEAAwEBAQEBAQEBAQAAAAAAAAECAwQFBgcICQoL/8QAtREAAgECBAQDBAcFBAQAAQJ3AAECAxEEBSExBhJBUQdhcRMiMoEIFEKRobHBCSMzUvAVYnLRChYkNOEl8RcYGRomJygpKjU2Nzg5OkNERUZHSElKU1RVVldYWVpjZGVmZ2hpanN0dXZ3eHl6goOEhYaHiImKkpOUlZaXmJmaoqOkpaanqKmqsrO0tba3uLm6wsPExcbHyMnK0tPU1dbX2Nna4uPk5ebn6Onq8vP09fb3+Pn6/9oADAMBAAIRAxEAPwCFR5bqTO6sergfl0q/HbGWJZJMSMVICtMQcevesu0vCsksLyO7DkfKAMZq2rus6oMDAIHcc9azTcdyrX2GMzB1j8+YluB+94HtRTGeUE5dcg9AmKKz97uNpH//2Q==",
  },
  {
    slug: "hero-02",
    title: "The founder steps in",
    caption: "Leading the ensemble from inside the rhythm.",
    wide: "/images/carousel/hero-02-wide.webp",
    wideSm: "/images/carousel/hero-02-wide-sm.webp",
    tall: "/images/carousel/hero-02-tall.webp",
    objectPosition: "50% 14%",
    width: 1920,
    height: 1080,
    lqip: "data:image/jpeg;base64,/9j/4AAQSkZJRgABAQAAAQABAAD/2wBDABMNDhEODBMRDxEVFBMXHTAfHRoaHToqLCMwRT1JR0Q9Q0FMVm1dTFFoUkFDX4JgaHF1e3x7SlyGkIV3j214e3b/2wBDARQVFR0ZHTgfHzh2T0NPdnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnb/wAARCAAOABgDASIAAhEBAxEB/8QAHwAAAQUBAQEBAQEAAAAAAAAAAAECAwQFBgcICQoL/8QAtRAAAgEDAwIEAwUFBAQAAAF9AQIDAAQRBRIhMUEGE1FhByJxFDKBkaEII0KxwRVS0fAkM2JyggkKFhcYGRolJicoKSo0NTY3ODk6Q0RFRkdISUpTVFVWV1hZWmNkZWZnaGlqc3R1dnd4eXqDhIWGh4iJipKTlJWWl5iZmqKjpKWmp6ipqrKztLW2t7i5usLDxMXGx8jJytLT1NXW19jZ2uHi4+Tl5ufo6erx8vP09fb3+Pn6/8QAHwEAAwEBAQEBAQEBAQAAAAAAAAECAwQFBgcICQoL/8QAtREAAgECBAQDBAcFBAQAAQJ3AAECAxEEBSExBhJBUQdhcRMiMoEIFEKRobHBCSMzUvAVYnLRChYkNOEl8RcYGRomJygpKjU2Nzg5OkNERUZHSElKU1RVVldYWVpjZGVmZ2hpanN0dXZ3eHl6goOEhYaHiImKkpOUlZaXmJmaoqOkpaanqKmqsrO0tba3uLm6wsPExcbHyMnK0tPU1dbX2Nna4uPk5ebn6Onq8vP09fb3+Pn6/9oADAMBAAIRAxEAPwBUwiZLqwHAOzGPyoQwuHbPmLjqqAbD6jPP51As8cbMCp3jLZ/Hj9KW7dhCFuUVy4HK8dRWFlctWaJWWJPlQvnAyzjOT68cUVStJlhhKOCFPJC859OT9KKp0+ok0f/Z",
  },
  {
    slug: "hero-03",
    title: "With family, in colour",
    caption: "Traditional red and gold \u2014 the celebration side of the band.",
    wide: "/images/carousel/hero-03-wide.webp",
    wideSm: "/images/carousel/hero-03-wide-sm.webp",
    tall: "/images/carousel/hero-03-tall.webp",
    objectPosition: "50% 6%",
    width: 1920,
    height: 1080,
    lqip: "data:image/jpeg;base64,/9j/4AAQSkZJRgABAQAAAQABAAD/2wBDABMNDhEODBMRDxEVFBMXHTAfHRoaHToqLCMwRT1JR0Q9Q0FMVm1dTFFoUkFDX4JgaHF1e3x7SlyGkIV3j214e3b/2wBDARQVFR0ZHTgfHzh2T0NPdnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnb/wAARCAAOABgDASIAAhEBAxEB/8QAHwAAAQUBAQEBAQEAAAAAAAAAAAECAwQFBgcICQoL/8QAtRAAAgEDAwIEAwUFBAQAAAF9AQIDAAQRBRIhMUEGE1FhByJxFDKBkaEII0KxwRVS0fAkM2JyggkKFhcYGRolJicoKSo0NTY3ODk6Q0RFRkdISUpTVFVWV1hZWmNkZWZnaGlqc3R1dnd4eXqDhIWGh4iJipKTlJWWl5iZmqKjpKWmp6ipqrKztLW2t7i5usLDxMXGx8jJytLT1NXW19jZ2uHi4+Tl5ufo6erx8vP09fb3+Pn6/8QAHwEAAwEBAQEBAQEBAQAAAAAAAAECAwQFBgcICQoL/8QAtREAAgECBAQDBAcFBAQAAQJ3AAECAxEEBSExBhJBUQdhcRMiMoEIFEKRobHBCSMzUvAVYnLRChYkNOEl8RcYGRomJygpKjU2Nzg5OkNERUZHSElKU1RVVldYWVpjZGVmZ2hpanN0dXZ3eHl6goOEhYaHiImKkpOUlZaXmJmaoqOkpaanqKmqsrO0tba3uLm6wsPExcbHyMnK0tPU1dbX2Nna4uPk5ebn6Onq8vP09fb3+Pn6/9oADAMBAAIRAxEAPwCuIswgxlFcfwoACfx7VYiWVY13SrGc5w/JH41mo6sgZlJJ5Pze1TqVeVQF2vIp2kMeOO9ZwbvY6504qLl+hYCSh2LuhPYs3B+gopkjSrgNIWBI6gcUV1JXPNk7PR/gf//Z",
  },
  {
    slug: "hero-04",
    title: "The voice, mid-song",
    caption: "A hand raised over the microphone stand, no spotlight required.",
    wide: "/images/carousel/hero-04-wide.webp",
    wideSm: "/images/carousel/hero-04-wide-sm.webp",
    tall: "/images/carousel/hero-04-tall.webp",
    objectPosition: "50% 10%",
    width: 1920,
    height: 1080,
    lqip: "data:image/jpeg;base64,/9j/4AAQSkZJRgABAQAAAQABAAD/2wBDABMNDhEODBMRDxEVFBMXHTAfHRoaHToqLCMwRT1JR0Q9Q0FMVm1dTFFoUkFDX4JgaHF1e3x7SlyGkIV3j214e3b/2wBDARQVFR0ZHTgfHzh2T0NPdnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnb/wAARCAAOABgDASIAAhEBAxEB/8QAHwAAAQUBAQEBAQEAAAAAAAAAAAECAwQFBgcICQoL/8QAtRAAAgEDAwIEAwUFBAQAAAF9AQIDAAQRBRIhMUEGE1FhByJxFDKBkaEII0KxwRVS0fAkM2JyggkKFhcYGRolJicoKSo0NTY3ODk6Q0RFRkdISUpTVFVWV1hZWmNkZWZnaGlqc3R1dnd4eXqDhIWGh4iJipKTlJWWl5iZmqKjpKWmp6ipqrKztLW2t7i5usLDxMXGx8jJytLT1NXW19jZ2uHi4+Tl5ufo6erx8vP09fb3+Pn6/8QAHwEAAwEBAQEBAQEBAQAAAAAAAAECAwQFBgcICQoL/8QAtREAAgECBAQDBAcFBAQAAQJ3AAECAxEEBSExBhJBUQdhcRMiMoEIFEKRobHBCSMzUvAVYnLRChYkNOEl8RcYGRomJygpKjU2Nzg5OkNERUZHSElKU1RVVldYWVpjZGVmZ2hpanN0dXZ3eHl6goOEhYaHiImKkpOUlZaXmJmaoqOkpaanqKmqsrO0tba3uLm6wsPExcbHyMnK0tPU1dbX2Nna4uPk5ebn6Onq8vP09fb3+Pn6/9oADAMBAAIRAxEAPwBlpDJOjFREcLyrA5OP8ikuUaO2WRTDt3fMkKjPP8//AK9JAJIGcmVnaRCAx6j1p21tqnzJCoO7BOc/WsZSvZoqGj1GQwiaKSUIhJIA3HZ/+qikLhVIcCQM5Y7gO9FTzscmm9D/2Q==",
  },
  {
    slug: "hero-05",
    title: "A full gathering",
    caption: "The band with family and friends beneath the canopy.",
    wide: "/images/carousel/hero-05-wide.webp",
    wideSm: "/images/carousel/hero-05-wide-sm.webp",
    tall: "/images/carousel/hero-05-tall.webp",
    objectPosition: "50% 8%",
    width: 1920,
    height: 1080,
    lqip: "data:image/jpeg;base64,/9j/4AAQSkZJRgABAQAAAQABAAD/2wBDABMNDhEODBMRDxEVFBMXHTAfHRoaHToqLCMwRT1JR0Q9Q0FMVm1dTFFoUkFDX4JgaHF1e3x7SlyGkIV3j214e3b/2wBDARQVFR0ZHTgfHzh2T0NPdnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnb/wAARCAAOABgDASIAAhEBAxEB/8QAHwAAAQUBAQEBAQEAAAAAAAAAAAECAwQFBgcICQoL/8QAtRAAAgEDAwIEAwUFBAQAAAF9AQIDAAQRBRIhMUEGE1FhByJxFDKBkaEII0KxwRVS0fAkM2JyggkKFhcYGRolJicoKSo0NTY3ODk6Q0RFRkdISUpTVFVWV1hZWmNkZWZnaGlqc3R1dnd4eXqDhIWGh4iJipKTlJWWl5iZmqKjpKWmp6ipqrKztLW2t7i5usLDxMXGx8jJytLT1NXW19jZ2uHi4+Tl5ufo6erx8vP09fb3+Pn6/8QAHwEAAwEBAQEBAQEBAQAAAAAAAAECAwQFBgcICQoL/8QAtREAAgECBAQDBAcFBAQAAQJ3AAECAxEEBSExBhJBUQdhcRMiMoEIFEKRobHBCSMzUvAVYnLRChYkNOEl8RcYGRomJygpKjU2Nzg5OkNERUZHSElKU1RVVldYWVpjZGVmZ2hpanN0dXZ3eHl6goOEhYaHiImKkpOUlZaXmJmaoqOkpaanqKmqsrO0tba3uLm6wsPExcbHyMnK0tPU1dbX2Nna4uPk5ebn6Onq8vP09fb3+Pn6/9oADAMBAAIRAxEAPwBhlACiGeRmdwoUup/keKniF4bjbPIyoVJyjdx2/X9KrRW0CtvCkHOevf1qUwwqB8rce9Lmj2BJ3u2V5b2UzyR+YciQBQ3WinMkasCqAEHdn3op866IOV9z/9k=",
  },
  {
    slug: "hero-06",
    title: "With the elder",
    caption: "An arm around the generation that came before.",
    wide: "/images/carousel/hero-06-wide.webp",
    wideSm: "/images/carousel/hero-06-wide-sm.webp",
    tall: "/images/carousel/hero-06-tall.webp",
    objectPosition: "50% 10%",
    width: 1920,
    height: 1080,
    lqip: "data:image/jpeg;base64,/9j/4AAQSkZJRgABAQAAAQABAAD/2wBDABMNDhEODBMRDxEVFBMXHTAfHRoaHToqLCMwRT1JR0Q9Q0FMVm1dTFFoUkFDX4JgaHF1e3x7SlyGkIV3j214e3b/2wBDARQVFR0ZHTgfHzh2T0NPdnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnb/wAARCAAOABgDASIAAhEBAxEB/8QAHwAAAQUBAQEBAQEAAAAAAAAAAAECAwQFBgcICQoL/8QAtRAAAgEDAwIEAwUFBAQAAAF9AQIDAAQRBRIhMUEGE1FhByJxFDKBkaEII0KxwRVS0fAkM2JyggkKFhcYGRolJicoKSo0NTY3ODk6Q0RFRkdISUpTVFVWV1hZWmNkZWZnaGlqc3R1dnd4eXqDhIWGh4iJipKTlJWWl5iZmqKjpKWmp6ipqrKztLW2t7i5usLDxMXGx8jJytLT1NXW19jZ2uHi4+Tl5ufo6erx8vP09fb3+Pn6/8QAHwEAAwEBAQEBAQEBAQAAAAAAAAECAwQFBgcICQoL/8QAtREAAgECBAQDBAcFBAQAAQJ3AAECAxEEBSExBhJBUQdhcRMiMoEIFEKRobHBCSMzUvAVYnLRChYkNOEl8RcYGRomJygpKjU2Nzg5OkNERUZHSElKU1RVVldYWVpjZGVmZ2hpanN0dXZ3eHl6goOEhYaHiImKkpOUlZaXmJmaoqOkpaanqKmqsrO0tba3uLm6wsPExcbHyMnK0tPU1dbX2Nna4uPk5ebn6Onq8vP09fb3+Pn6/9oADAMBAAIRAxEAPwC3aGOOIKqux64OMmkvYpijM+yM7sKVOcjmscXUrQqhbDRkFsDgj0q5cXxKLEQWCy/Lk9Bt6U6cFfUU5NR0LUs0UsZDKclcHsfyorIkvJfNdRtyTgnFFKVPV2FGbtqf/9k=",
  },
  {
    slug: "hero-album",
    title: "Nmor Na Kesu — coming soon!!",
    caption: "12 December 2026 · streaming on Audiomack.",
    wide: "/images/carousel/hero-album-1920x1080.webp",
    wideSm: "/images/carousel/hero-album-1280x720.webp",
    tall: "/images/carousel/hero-album-1080x1920.webp",
    objectPosition: "50% 50%",
    width: 1920,
    height: 1080,
    lqip: "",
    href: "/nmor-na-kesu",
    poster: true,
  },
  {
    slug: "hero-audiomack",
    title: "The Audiomack profile",
    caption: "Follow, like and share the band on Audiomack.",
    wide: "/images/carousel/hero-audiomack-1920x1080.webp",
    wideSm: "/images/carousel/hero-audiomack-1280x720.webp",
    tall: "/images/carousel/hero-audiomack-1080x1920.webp",
    objectPosition: "50% 50%",
    width: 1920,
    height: 1080,
    lqip: "",
    href: "https://audiomack.com/ezenwatadancebandofafrica",
    poster: true,
  },
];
