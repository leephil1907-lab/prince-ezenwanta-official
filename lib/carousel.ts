/**
 * Hero carousel slides — the artist’s own event photography, restored and
 * colour-graded by scripts/enhance-photos.py.
 *
 * Three renditions per slide:
 *   tall    1080x1350  the primary frame — phones AND desktop. These
 *                      sources are portrait phone photographs, so a tall
 *                      frame stays sharp and lets CSS object-position
 *                      decide the vertical crop.
 *   wide    1920x1080  landscape crop, used on very wide screens
 *   wideSm   960x540   smaller landscape crop
 *
 * Plain <picture> sources rather than next/image: the hero is full-bleed,
 * so pre-sized files avoid generating 3840px variants at request time and
 * keep decoder memory flat on phones.
 */

export type HeroSlide = {
  slug: string;
  title: string;
  caption: string;
  wide: string;
  wideSm: string;
  tall: string;
  wideSm2: string;
  objectPosition: string;
  width: number;
  height: number;
  lqip: string;
};

export const HERO_SLIDES: HeroSlide[] = [
  {
    slug: "hero-01",
    title: "Live at a Delta State ceremony",
    caption: "The band on the sand \u2014 talking drums, horns and a song the whole field knows.",
    wide: "/images/carousel/hero-01-wide.webp",
    wideSm: "/images/carousel/hero-01-wide-sm.webp",
    tall: "/images/carousel/hero-01-tall.webp",
    wideSm2: "/images/carousel/hero-01-wide-sm.webp",
    objectPosition: "50% 26%",
    width: 1920,
    height: 1080,
    lqip: "data:image/jpeg;base64,/9j/4AAQSkZJRgABAQAAAQABAAD/2wBDABMNDhEODBMRDxEVFBMXHTAfHRoaHToqLCMwRT1JR0Q9Q0FMVm1dTFFoUkFDX4JgaHF1e3x7SlyGkIV3j214e3b/2wBDARQVFR0ZHTgfHzh2T0NPdnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnb/wAARCAAOABgDASIAAhEBAxEB/8QAHwAAAQUBAQEBAQEAAAAAAAAAAAECAwQFBgcICQoL/8QAtRAAAgEDAwIEAwUFBAQAAAF9AQIDAAQRBRIhMUEGE1FhByJxFDKBkaEII0KxwRVS0fAkM2JyggkKFhcYGRolJicoKSo0NTY3ODk6Q0RFRkdISUpTVFVWV1hZWmNkZWZnaGlqc3R1dnd4eXqDhIWGh4iJipKTlJWWl5iZmqKjpKWmp6ipqrKztLW2t7i5usLDxMXGx8jJytLT1NXW19jZ2uHi4+Tl5ufo6erx8vP09fb3+Pn6/8QAHwEAAwEBAQEBAQEBAQAAAAAAAAECAwQFBgcICQoL/8QAtREAAgECBAQDBAcFBAQAAQJ3AAECAxEEBSExBhJBUQdhcRMiMoEIFEKRobHBCSMzUvAVYnLRChYkNOEl8RcYGRomJygpKjU2Nzg5OkNERUZHSElKU1RVVldYWVpjZGVmZ2hpanN0dXZ3eHl6goOEhYaHiImKkpOUlZaXmJmaoqOkpaanqKmqsrO0tba3uLm6wsPExcbHyMnK0tPU1dbX2Nna4uPk5ebn6Onq8vP09fb3+Pn6/9oADAMBAAIRAxEAPwA/txfLAWH/AFgIQ5/D09aLdJbGLzInWQSYQEE/NjqRms6OMQyPP97zE2bckYyBW3eRr51mpG5Ax+U9Pu0r6DKInu7hlfJZM5VARyvc8fhRUTTSPYyyRkLJATgkdQByKKFfoJ2P/9k=",
  },
  {
    slug: "hero-02",
    title: "The founder steps in",
    caption: "Prince Udorji Achuka down in the dance, leading the ensemble from inside the rhythm.",
    wide: "/images/carousel/hero-02-wide.webp",
    wideSm: "/images/carousel/hero-02-wide-sm.webp",
    tall: "/images/carousel/hero-02-tall.webp",
    wideSm2: "/images/carousel/hero-02-wide-sm.webp",
    objectPosition: "50% 26%",
    width: 1920,
    height: 1080,
    lqip: "data:image/jpeg;base64,/9j/4AAQSkZJRgABAQAAAQABAAD/2wBDABMNDhEODBMRDxEVFBMXHTAfHRoaHToqLCMwRT1JR0Q9Q0FMVm1dTFFoUkFDX4JgaHF1e3x7SlyGkIV3j214e3b/2wBDARQVFR0ZHTgfHzh2T0NPdnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnb/wAARCAAOABgDASIAAhEBAxEB/8QAHwAAAQUBAQEBAQEAAAAAAAAAAAECAwQFBgcICQoL/8QAtRAAAgEDAwIEAwUFBAQAAAF9AQIDAAQRBRIhMUEGE1FhByJxFDKBkaEII0KxwRVS0fAkM2JyggkKFhcYGRolJicoKSo0NTY3ODk6Q0RFRkdISUpTVFVWV1hZWmNkZWZnaGlqc3R1dnd4eXqDhIWGh4iJipKTlJWWl5iZmqKjpKWmp6ipqrKztLW2t7i5usLDxMXGx8jJytLT1NXW19jZ2uHi4+Tl5ufo6erx8vP09fb3+Pn6/8QAHwEAAwEBAQEBAQEBAQAAAAAAAAECAwQFBgcICQoL/8QAtREAAgECBAQDBAcFBAQAAQJ3AAECAxEEBSExBhJBUQdhcRMiMoEIFEKRobHBCSMzUvAVYnLRChYkNOEl8RcYGRomJygpKjU2Nzg5OkNERUZHSElKU1RVVldYWVpjZGVmZ2hpanN0dXZ3eHl6goOEhYaHiImKkpOUlZaXmJmaoqOkpaanqKmqsrO0tba3uLm6wsPExcbHyMnK0tPU1dbX2Nna4uPk5ebn6Onq8vP09fb3+Pn6/9oADAMBAAIRAxEAPwBbaaKVcALEUGCByKVTHO0yJBvkjUurBc7z2HB4qIXCAYK4A4OB1pRqbkfuF8pF4ABx+fY1zqKvdl2EEJhiL3KmN2UMUPPJ9P8ACii5vnEvlzYlKgYJUDtnp+NFDgrhY//Z",
  },
  {
    slug: "hero-03",
    title: "Twenty-two years of the same voice",
    caption: "Photographed in 2013 \u2014 the frontman who has carried this band the whole way.",
    wide: "/images/carousel/hero-03-wide.webp",
    wideSm: "/images/carousel/hero-03-wide-sm.webp",
    tall: "/images/carousel/hero-03-tall.webp",
    wideSm2: "/images/carousel/hero-03-wide-sm.webp",
    objectPosition: "50% 6%",
    width: 1920,
    height: 1080,
    lqip: "data:image/jpeg;base64,/9j/4AAQSkZJRgABAQAAAQABAAD/2wBDABMNDhEODBMRDxEVFBMXHTAfHRoaHToqLCMwRT1JR0Q9Q0FMVm1dTFFoUkFDX4JgaHF1e3x7SlyGkIV3j214e3b/2wBDARQVFR0ZHTgfHzh2T0NPdnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnb/wAARCAAOABgDASIAAhEBAxEB/8QAHwAAAQUBAQEBAQEAAAAAAAAAAAECAwQFBgcICQoL/8QAtRAAAgEDAwIEAwUFBAQAAAF9AQIDAAQRBRIhMUEGE1FhByJxFDKBkaEII0KxwRVS0fAkM2JyggkKFhcYGRolJicoKSo0NTY3ODk6Q0RFRkdISUpTVFVWV1hZWmNkZWZnaGlqc3R1dnd4eXqDhIWGh4iJipKTlJWWl5iZmqKjpKWmp6ipqrKztLW2t7i5usLDxMXGx8jJytLT1NXW19jZ2uHi4+Tl5ufo6erx8vP09fb3+Pn6/8QAHwEAAwEBAQEBAQEBAQAAAAAAAAECAwQFBgcICQoL/8QAtREAAgECBAQDBAcFBAQAAQJ3AAECAxEEBSExBhJBUQdhcRMiMoEIFEKRobHBCSMzUvAVYnLRChYkNOEl8RcYGRomJygpKjU2Nzg5OkNERUZHSElKU1RVVldYWVpjZGVmZ2hpanN0dXZ3eHl6goOEhYaHiImKkpOUlZaXmJmaoqOkpaanqKmqsrO0tba3uLm6wsPExcbHyMnK0tPU1dbX2Nna4uPk5ebn6Onq8vP09fb3+Pn6/9oADAMBAAIRAxEAPwCafyWvLcIQzq2D6CtZljSMykqI8csegrkBMySFHJJwDkVqPJI3h5wZCV3YGeuN2aSZtVoqMU0yUSxQl/NDkTP+7J70VnXczNY27H+DH+f0oq7HMf/Z",
  },
  {
    slug: "hero-04",
    title: "Praise in motion",
    caption: "Ukwuani highlife at full pace, with the dance line on the ground around him.",
    wide: "/images/carousel/hero-04-wide.webp",
    wideSm: "/images/carousel/hero-04-wide-sm.webp",
    tall: "/images/carousel/hero-04-tall.webp",
    wideSm2: "/images/carousel/hero-04-wide-sm.webp",
    objectPosition: "50% 8%",
    width: 1920,
    height: 1080,
    lqip: "data:image/jpeg;base64,/9j/4AAQSkZJRgABAQAAAQABAAD/2wBDABMNDhEODBMRDxEVFBMXHTAfHRoaHToqLCMwRT1JR0Q9Q0FMVm1dTFFoUkFDX4JgaHF1e3x7SlyGkIV3j214e3b/2wBDARQVFR0ZHTgfHzh2T0NPdnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnb/wAARCAAOABgDASIAAhEBAxEB/8QAHwAAAQUBAQEBAQEAAAAAAAAAAAECAwQFBgcICQoL/8QAtRAAAgEDAwIEAwUFBAQAAAF9AQIDAAQRBRIhMUEGE1FhByJxFDKBkaEII0KxwRVS0fAkM2JyggkKFhcYGRolJicoKSo0NTY3ODk6Q0RFRkdISUpTVFVWV1hZWmNkZWZnaGlqc3R1dnd4eXqDhIWGh4iJipKTlJWWl5iZmqKjpKWmp6ipqrKztLW2t7i5usLDxMXGx8jJytLT1NXW19jZ2uHi4+Tl5ufo6erx8vP09fb3+Pn6/8QAHwEAAwEBAQEBAQEBAQAAAAAAAAECAwQFBgcICQoL/8QAtREAAgECBAQDBAcFBAQAAQJ3AAECAxEEBSExBhJBUQdhcRMiMoEIFEKRobHBCSMzUvAVYnLRChYkNOEl8RcYGRomJygpKjU2Nzg5OkNERUZHSElKU1RVVldYWVpjZGVmZ2hpanN0dXZ3eHl6goOEhYaHiImKkpOUlZaXmJmaoqOkpaanqKmqsrO0tba3uLm6wsPExcbHyMnK0tPU1dbX2Nna4uPk5ebn6Onq8vP09fb3+Pn6/9oADAMBAAIRAxEAPwAinudzfvGOVDRDG0Nxzzj1qyl3dLBm6hBVmK7WwQ348fnWVDfXCDakpC4+6RkZonubi4WOSeTKnKgKOgJ/+tUy0ZUfeNJ9UcO6SWmRH97a2SD9KKy479ESZpYVdkA+bHJ7UUnPyCUeV2P/2Q==",
  },
  {
    slug: "hero-05",
    title: "The bandleader",
    caption: "Founder, bandleader and voice of De Eze Ewenwata Dance Band of Africa.",
    wide: "/images/carousel/hero-05-wide.webp",
    wideSm: "/images/carousel/hero-05-wide-sm.webp",
    tall: "/images/carousel/hero-05-tall.webp",
    wideSm2: "/images/carousel/hero-05-wide-sm.webp",
    objectPosition: "50% 8%",
    width: 1920,
    height: 1080,
    lqip: "data:image/jpeg;base64,/9j/4AAQSkZJRgABAQAAAQABAAD/2wBDABMNDhEODBMRDxEVFBMXHTAfHRoaHToqLCMwRT1JR0Q9Q0FMVm1dTFFoUkFDX4JgaHF1e3x7SlyGkIV3j214e3b/2wBDARQVFR0ZHTgfHzh2T0NPdnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnb/wAARCAAOABgDASIAAhEBAxEB/8QAHwAAAQUBAQEBAQEAAAAAAAAAAAECAwQFBgcICQoL/8QAtRAAAgEDAwIEAwUFBAQAAAF9AQIDAAQRBRIhMUEGE1FhByJxFDKBkaEII0KxwRVS0fAkM2JyggkKFhcYGRolJicoKSo0NTY3ODk6Q0RFRkdISUpTVFVWV1hZWmNkZWZnaGlqc3R1dnd4eXqDhIWGh4iJipKTlJWWl5iZmqKjpKWmp6ipqrKztLW2t7i5usLDxMXGx8jJytLT1NXW19jZ2uHi4+Tl5ufo6erx8vP09fb3+Pn6/8QAHwEAAwEBAQEBAQEBAQAAAAAAAAECAwQFBgcICQoL/8QAtREAAgECBAQDBAcFBAQAAQJ3AAECAxEEBSExBhJBUQdhcRMiMoEIFEKRobHBCSMzUvAVYnLRChYkNOEl8RcYGRomJygpKjU2Nzg5OkNERUZHSElKU1RVVldYWVpjZGVmZ2hpanN0dXZ3eHl6goOEhYaHiImKkpOUlZaXmJmaoqOkpaanqKmqsrO0tba3uLm6wsPExcbHyMnK0tPU1dbX2Nna4uPk5ebn6Onq8vP09fb3+Pn6/9oADAMBAAIRAxEAPwBCIXlCTbxKmVx5XHzD2NWrH91NGtrCWi2newTk496giiEsaTSu5Lr82w7QBj05zWhbukVpsh3BfeiyHdlaK7jXzfNlaTnjcu3aKKS5sUYSyLI4Z8nGBjmijQSP/9k=",
  },
  {
    slug: "hero-06",
    title: "A family inheritance",
    caption: "From the family archive \u2014 where the singing began, long before the studio.",
    wide: "/images/carousel/hero-06-wide.webp",
    wideSm: "/images/carousel/hero-06-wide-sm.webp",
    tall: "/images/carousel/hero-06-tall.webp",
    wideSm2: "/images/carousel/hero-06-wide-sm.webp",
    objectPosition: "50% 22%",
    width: 1920,
    height: 1080,
    lqip: "data:image/jpeg;base64,/9j/4AAQSkZJRgABAQAAAQABAAD/2wBDABMNDhEODBMRDxEVFBMXHTAfHRoaHToqLCMwRT1JR0Q9Q0FMVm1dTFFoUkFDX4JgaHF1e3x7SlyGkIV3j214e3b/2wBDARQVFR0ZHTgfHzh2T0NPdnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnb/wAARCAAOABgDASIAAhEBAxEB/8QAHwAAAQUBAQEBAQEAAAAAAAAAAAECAwQFBgcICQoL/8QAtRAAAgEDAwIEAwUFBAQAAAF9AQIDAAQRBRIhMUEGE1FhByJxFDKBkaEII0KxwRVS0fAkM2JyggkKFhcYGRolJicoKSo0NTY3ODk6Q0RFRkdISUpTVFVWV1hZWmNkZWZnaGlqc3R1dnd4eXqDhIWGh4iJipKTlJWWl5iZmqKjpKWmp6ipqrKztLW2t7i5usLDxMXGx8jJytLT1NXW19jZ2uHi4+Tl5ufo6erx8vP09fb3+Pn6/8QAHwEAAwEBAQEBAQEBAQAAAAAAAAECAwQFBgcICQoL/8QAtREAAgECBAQDBAcFBAQAAQJ3AAECAxEEBSExBhJBUQdhcRMiMoEIFEKRobHBCSMzUvAVYnLRChYkNOEl8RcYGRomJygpKjU2Nzg5OkNERUZHSElKU1RVVldYWVpjZGVmZ2hpanN0dXZ3eHl6goOEhYaHiImKkpOUlZaXmJmaoqOkpaanqKmqsrO0tba3uLm6wsPExcbHyMnK0tPU1dbX2Nna4uPk5ebn6Onq8vP09fb3+Pn6/9oADAMBAAIRAxEAPwCEb2sY1KQhTzgE5GBkc4/D8akSzn8qNp4fKSX5VAfJ3HoTjGBzRbmA6SmEbK7SWPUnGPyrUkv2TT3kUHP8Oe3p/Os7u1inCF72OfulZI7lpUETRYVo85LE98/SirVyqrZCdsmQIdvfBPI6+lFUmS4JbH//2Q==",
  },
];
