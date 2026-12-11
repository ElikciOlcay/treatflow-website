import type { HomeNeuCustomerStory } from "./home-neu/types";

/**
 * „Meet the Studio“ – Kundeninterviews (nur Deutsch).
 * Neueste Folge zuerst (Reihenfolge der Seite /meet-the-studio).
 * Die Reihenfolge im Startseiten-Slider legt `homepageEpisodeOrder` fest.
 * Videos: /public/videos/kunden/, Vorschaubilder: /public/images/video/kunden/
 */
export type MeetTheStudioEpisode = HomeNeuCustomerStory & {
  /** Folgennummer, z. B. 3 */
  episode: number;
  studio: string;
  city: string;
};

export const meetTheStudioEpisodes: MeetTheStudioEpisode[] = [
  {
    episode: 4,
    studio: "MedFace Concept",
    city: "Weiterstadt",
    kicker: "Meet the Studio · Folge 04",
    title: "„Maximale Arbeitserleichterung mit genialem Kundensupport.“",
    text: "Dr. Stefanie Ruschmann hat 2024 die Praxis MedFace Concept in Weiterstadt gegründet. Im Interview erzählt sie, warum sie Aufklärungen nicht mehr ausdruckt und abheftet, wie Treatflow mit Lexware zusammenspielt und warum sie pro Patient heute fast nur noch halb so lange braucht.",
    points: [
      "Anamnese und Aufklärung füllen Patientinnen in Ruhe zu Hause aus",
      "Rechnung mit einem Klick in Lexware – kein Abtippen mehr",
      "Fast halb so viel Zeit pro Patient, kein Papierkram",
    ],
    person: "Dr. Stefanie Ruschmann · Gründerin, MedFace Concept Weiterstadt",
    cta: "Kostenlos testen",
    video: {
      src: "/videos/kunden/meet-the-studio-medface-concept.mp4",
      poster: "/images/video/kunden/meet-the-studio-medface-concept-hook.jpg",
      posterAlt: "Dr. Stefanie Ruschmann von MedFace Concept in Weiterstadt im Interview über Treatflow",
      playLabel: "Kundeninterview mit Steffi abspielen",
      schema: {
        name: "Meet the Studio #04: MedFace Concept Weiterstadt",
        description:
          "Dr. Stefanie Ruschmann, Gründerin der Praxis MedFace Concept in Weiterstadt, erzählt, wie digitale Aufklärung, die Lexware-Anbindung und der Kundensupport von Treatflow ihren Praxisalltag vereinfacht haben.",
        uploadDate: "2026-12-11",
        duration: "PT1M28S",
      },
    },
  },
  {
    episode: 3,
    studio: "Vanessa Aesthetics",
    city: "Pfullingen",
    kicker: "Meet the Studio · Folge 03",
    title: "„Eine unglaubliche Zeitersparnis und eine extreme Erleichterung.“",
    text: "Vanessa Nikolaidis ist Heilpraktikerin und führt in Pfullingen ihre Praxis Vanessa Aesthetics. Im Interview erzählt sie, wie sie vom Papierkram zu einem System gekommen ist, in dem Online-Buchung, Aufklärung, Doku und Kasse zusammenlaufen.",
    points: [
      "Kundinnen buchen online und füllen alles vor dem Termin aus",
      "Foto-Dokumentation mit Einzeichnungen direkt im Bild",
      "Kasse mit Gutscheinen – auch der Steuerberater ist zufrieden",
    ],
    person: "Vanessa Nikolaidis · Inhaberin, Vanessa Aesthetics Pfullingen",
    cta: "Kostenlos testen",
    video: {
      src: "/videos/kunden/meet-the-studio-vanessa-aesthetics.mp4",
      poster: "/images/video/kunden/meet-the-studio-vanessa-aesthetics-hook.jpg",
      posterAlt: "Vanessa Nikolaidis von Vanessa Aesthetics in Pfullingen im Interview über Treatflow",
      playLabel: "Kundeninterview mit Vanessa abspielen",
      schema: {
        name: "Meet the Studio #03: Vanessa Aesthetics Pfullingen",
        description:
          "Vanessa Nikolaidis, Heilpraktikerin und Inhaberin von Vanessa Aesthetics in Pfullingen, erzählt, wie Online-Buchung, Aufklärung vor dem Termin, Foto-Dokumentation und Kasse mit Treatflow in einem System zusammenlaufen.",
        uploadDate: "2026-12-11",
        duration: "PT1M28S",
      },
    },
  },
  {
    episode: 2,
    studio: "Aesthetica Naturheilzentrum",
    city: "Ulm",
    kicker: "Meet the Studio · Folge 02",
    title: "„Das Beste, was ihr je machen konntet.“",
    text: "Sharon Decker führt das Aesthetica Naturheilzentrum in Ulm. Im Interview erzählt sie, warum sie von einer teuren Software gewechselt hat und wie Formulare vorab, Doku und Kasse ihren Praxisalltag verändert haben.",
    points: [
      "Umstieg ohne Aufwand – Daten und Formulare übernommen",
      "Kontraindikationen schon vor dem Termin erkennen",
      "Kasse, die auch die Prüfung durchs Finanzamt besteht",
    ],
    person: "Sharon Decker · Inhaberin, Aesthetica Naturheilzentrum Ulm",
    cta: "Kostenlos testen",
    video: {
      src: "/videos/kunden/meet-the-studio-aesthetica.mp4",
      poster: "/images/video/kunden/meet-the-studio-aesthetica-poster.jpg",
      posterAlt: "Sharon Decker vom Aesthetica Naturheilzentrum Ulm im Interview über Treatflow",
      playLabel: "Kundeninterview mit Sharon abspielen",
      schema: {
        name: "Meet the Studio #02: Aesthetica Naturheilzentrum Ulm",
        description:
          "Sharon Decker, Inhaberin des Aesthetica Naturheilzentrums in Ulm, erzählt, warum sie zu Treatflow gewechselt ist und wie Formulare vorab, Dokumentation und Kasse ihren Praxisalltag verändert haben.",
        uploadDate: "2026-12-10",
        duration: "PT1M25S",
      },
    },
  },
];

/** Reihenfolge im Slider auf der Startseite (Folgennummern). Folgen, die hier fehlen, kommen danach. */
const homepageEpisodeOrder = [3, 4, 2];

export const homepageEpisodes: MeetTheStudioEpisode[] = [
  ...homepageEpisodeOrder
    .map((n) => meetTheStudioEpisodes.find((e) => e.episode === n))
    .filter((e): e is MeetTheStudioEpisode => Boolean(e)),
  ...meetTheStudioEpisodes.filter((e) => !homepageEpisodeOrder.includes(e.episode)),
];

const SITE_URL = "https://www.treatflow.io";

/** VideoObject (JSON-LD) für eine Folge. */
export function meetTheStudioVideoSchema(story: HomeNeuCustomerStory) {
  return {
    "@context": "https://schema.org",
    "@type": "VideoObject",
    name: story.video.schema.name,
    description: story.video.schema.description,
    thumbnailUrl: [`${SITE_URL}${story.video.poster}`],
    contentUrl: `${SITE_URL}${story.video.src}`,
    uploadDate: story.video.schema.uploadDate,
    duration: story.video.schema.duration,
    inLanguage: "de",
  };
}
