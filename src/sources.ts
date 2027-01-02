import {validEntry,type Entry} from './contracts.ts';
import {bedtimeShelves} from './bedtime-shelves.ts';
import {echoShelves} from './echo-shelves.ts';
export interface Edition {id:string;thinker:string;title:string;source:string;shelf?:string;translator?:string;inspected?:string;tracks:{id:string;title:string;reader:string;seconds:number;url:string}[]}
// Exact chapter links from the named LibriVox catalog pages, checked 2026-12-20 (original five) and 2026-12-27 (night library).
// No recording bytes are bundled or automatically fetched.
export const editions:Edition[]=[
  {
    "id": "jung",
    "thinker": "Carl Gustav Jung",
    "title": "Collected Papers on Analytical Psychology",
    "source": "https://librivox.org/collected-papers-on-analytical-psychology-by-carl-gustav-jung/",
    "tracks": [
      {
        "id": "jung-00",
        "title": "Preface by Editor; Preface by Author to 2nd Edition; Preface by Author to 1st Edition",
        "reader": "mmelhart",
        "seconds": 1382,
        "url": "https://www.archive.org/download/collectedpapersonanalyticalpsychology_2011_librivox/papersonanalyticalpsychology_00_jung_64kb.mp3"
      },
      {
        "id": "jung-01",
        "title": "CHAPTER I On the Psychology and Pathology of so-called Occult Phenomena",
        "reader": "Owlivia",
        "seconds": 1919,
        "url": "https://www.archive.org/download/collectedpapersonanalyticalpsychology_2011_librivox/papersonanalyticalpsychology_01_jung_64kb.mp3"
      },
      {
        "id": "jung-02",
        "title": "CHAPTER I Case of Somnambulism in a Person with Neuropathic Inheritance (Spiritualistic Medium)",
        "reader": "Owlivia",
        "seconds": 2033,
        "url": "https://www.archive.org/download/collectedpapersonanalyticalpsychology_2011_librivox/papersonanalyticalpsychology_02_jung_64kb.mp3"
      },
      {
        "id": "jung-03",
        "title": "CHAPTER I Development of the Somnambulic Personalities",
        "reader": "Owlivia",
        "seconds": 1300,
        "url": "https://www.archive.org/download/collectedpapersonanalyticalpsychology_2011_librivox/papersonanalyticalpsychology_03_jung_64kb.mp3"
      },
      {
        "id": "jung-04",
        "title": "CHAPTER I Mystic Science and Mystic System of Powers; Semi-Somnambulism",
        "reader": "Nichalia Schwartz",
        "seconds": 1456,
        "url": "https://www.archive.org/download/collectedpapersonanalyticalpsychology_2011_librivox/papersonanalyticalpsychology_04_jung_64kb.mp3"
      },
      {
        "id": "jung-05",
        "title": "CHAPTER I Mystic Science and Mystic System of Powers; Automatisms",
        "reader": "Jhiu",
        "seconds": 1919,
        "url": "https://www.archive.org/download/collectedpapersonanalyticalpsychology_2011_librivox/papersonanalyticalpsychology_05_jung_64kb.mp3"
      },
      {
        "id": "jung-06",
        "title": "CHAPTER I The Change in Character",
        "reader": "MajorHistory",
        "seconds": 1600,
        "url": "https://www.archive.org/download/collectedpapersonanalyticalpsychology_2011_librivox/papersonanalyticalpsychology_06_jung_64kb.mp3"
      },
      {
        "id": "jung-07",
        "title": "CHAPTER I Relation to the Hysterical Attack; Relationship to the Unconscious Personality",
        "reader": "MajorHistory",
        "seconds": 1284,
        "url": "https://www.archive.org/download/collectedpapersonanalyticalpsychology_2011_librivox/papersonanalyticalpsychology_07_jung_64kb.mp3"
      },
      {
        "id": "jung-08",
        "title": "CHAPTER I Course; The Unconscious Additional Creative Work",
        "reader": "Owlivia",
        "seconds": 1199,
        "url": "https://www.archive.org/download/collectedpapersonanalyticalpsychology_2011_librivox/papersonanalyticalpsychology_08_jung_64kb.mp3"
      },
      {
        "id": "jung-09",
        "title": "CHAPTER II The Association Method Lecture I",
        "reader": "Arden",
        "seconds": 2172,
        "url": "https://www.archive.org/download/collectedpapersonanalyticalpsychology_2011_librivox/papersonanalyticalpsychology_09_jung_64kb.mp3"
      },
      {
        "id": "jung-10",
        "title": "CHAPTER II Lecture II The Familial Constellations",
        "reader": "Geoffrey DeSena",
        "seconds": 1404,
        "url": "https://www.archive.org/download/collectedpapersonanalyticalpsychology_2011_librivox/papersonanalyticalpsychology_10_jung_64kb.mp3"
      },
      {
        "id": "jung-11",
        "title": "CHAPTER II Lecture III.—Experiences concerning the Psychic Life of the Child, Part 1",
        "reader": "Simona Rusu",
        "seconds": 1706,
        "url": "https://www.archive.org/download/collectedpapersonanalyticalpsychology_2011_librivox/papersonanalyticalpsychology_11_jung_64kb.mp3"
      },
      {
        "id": "jung-12",
        "title": "CHAPTER II Lecture III.—Experiences concerning the Psychic Life of the Child, Part 2",
        "reader": "Simona Rusu",
        "seconds": 1515,
        "url": "https://www.archive.org/download/collectedpapersonanalyticalpsychology_2011_librivox/papersonanalyticalpsychology_12_jung_64kb.mp3"
      },
      {
        "id": "jung-13",
        "title": "CHAPTER III The Significance of the Father in the Destiny of the Individual, Part 1",
        "reader": "Geoffrey DeSena",
        "seconds": 1096,
        "url": "https://www.archive.org/download/collectedpapersonanalyticalpsychology_2011_librivox/papersonanalyticalpsychology_13_jung_64kb.mp3"
      },
      {
        "id": "jung-14",
        "title": "CHAPTER III The Significance of the Father in the Destiny of the Individual, Part 2",
        "reader": "Geoffrey DeSena",
        "seconds": 1225,
        "url": "https://www.archive.org/download/collectedpapersonanalyticalpsychology_2011_librivox/papersonanalyticalpsychology_14_jung_64kb.mp3"
      },
      {
        "id": "jung-15",
        "title": "CHAPTER IV A Contribution to the Psychology of Rumour",
        "reader": "Availle",
        "seconds": 2099,
        "url": "https://www.archive.org/download/collectedpapersonanalyticalpsychology_2011_librivox/papersonanalyticalpsychology_15_jung_64kb.mp3"
      },
      {
        "id": "jung-16",
        "title": "CHAPTER V On the Significance of Number-Dreams",
        "reader": "Kurt",
        "seconds": 1378,
        "url": "https://www.archive.org/download/collectedpapersonanalyticalpsychology_2011_librivox/papersonanalyticalpsychology_16_jung_64kb.mp3"
      },
      {
        "id": "jung-17",
        "title": "CHAPTER VI A Criticism of Bleuler's \"Theory of Schizophrenic Negativism\"",
        "reader": "Joshua Paul Seeger",
        "seconds": 853,
        "url": "https://www.archive.org/download/collectedpapersonanalyticalpsychology_2011_librivox/papersonanalyticalpsychology_17_jung_64kb.mp3"
      },
      {
        "id": "jung-18",
        "title": "CHAPTER VII Psychoanalysis, Part 1",
        "reader": "Owlivia",
        "seconds": 1298,
        "url": "https://www.archive.org/download/collectedpapersonanalyticalpsychology_2011_librivox/papersonanalyticalpsychology_18_jung_64kb.mp3"
      },
      {
        "id": "jung-19",
        "title": "CHAPTER VII Psychoanalysis, Part 2",
        "reader": "Owlivia",
        "seconds": 1184,
        "url": "https://www.archive.org/download/collectedpapersonanalyticalpsychology_2011_librivox/papersonanalyticalpsychology_19_jung_64kb.mp3"
      },
      {
        "id": "jung-20",
        "title": "CHAPTER VIII On Psychoanalysis",
        "reader": "Tom Carroll",
        "seconds": 1440,
        "url": "https://www.archive.org/download/collectedpapersonanalyticalpsychology_2011_librivox/papersonanalyticalpsychology_20_jung_64kb.mp3"
      },
      {
        "id": "jung-21",
        "title": "CHAPTER IX On Some Crucial Points in Psychoanalysis: Letter I.—Loÿ; Letter II.—Jung",
        "reader": "socks4tay",
        "seconds": 1034,
        "url": "https://www.archive.org/download/collectedpapersonanalyticalpsychology_2011_librivox/papersonanalyticalpsychology_21_jung_64kb.mp3"
      },
      {
        "id": "jung-22",
        "title": "CHAPTER IX On Some Crucial Points in Psychoanalysis: Letter III.—Loÿ; Letter IV.—Jung",
        "reader": "skgm1010",
        "seconds": 1035,
        "url": "https://www.archive.org/download/collectedpapersonanalyticalpsychology_2011_librivox/papersonanalyticalpsychology_22_jung_64kb.mp3"
      },
      {
        "id": "jung-23",
        "title": "CHAPTER IX On Some Crucial Points in Psychoanalysis: Letter V.—Loÿ; Letter VI.—Jung",
        "reader": "pianoroll262",
        "seconds": 1031,
        "url": "https://www.archive.org/download/collectedpapersonanalyticalpsychology_2011_librivox/papersonanalyticalpsychology_23_jung_64kb.mp3"
      },
      {
        "id": "jung-24",
        "title": "CHAPTER IX On Some Crucial Points in Psychoanalysis: Letter VII.—Loÿ; Letter VIII.—Jung",
        "reader": "Tom Carroll",
        "seconds": 1323,
        "url": "https://www.archive.org/download/collectedpapersonanalyticalpsychology_2011_librivox/papersonanalyticalpsychology_24_jung_64kb.mp3"
      },
      {
        "id": "jung-25",
        "title": "CHAPTER IX On Some Crucial Points in Psychoanalysis: Letter IX.—Loÿ; Letter X.—Jung",
        "reader": "Tom Carroll",
        "seconds": 1657,
        "url": "https://www.archive.org/download/collectedpapersonanalyticalpsychology_2011_librivox/papersonanalyticalpsychology_25_jung_64kb.mp3"
      },
      {
        "id": "jung-26",
        "title": "CHAPTER X On the Importance of the Unconscious in Psychopathology",
        "reader": "AJBinney",
        "seconds": 968,
        "url": "https://www.archive.org/download/collectedpapersonanalyticalpsychology_2011_librivox/papersonanalyticalpsychology_26_jung_64kb.mp3"
      },
      {
        "id": "jung-27",
        "title": "CHAPTER XI A Contribution to the Study of Psychological Types",
        "reader": "Kurt",
        "seconds": 1718,
        "url": "https://www.archive.org/download/collectedpapersonanalyticalpsychology_2011_librivox/papersonanalyticalpsychology_27_jung_64kb.mp3"
      },
      {
        "id": "jung-28",
        "title": "CHAPTER XII The Psychology of Dreams",
        "reader": "Kurt",
        "seconds": 1918,
        "url": "https://www.archive.org/download/collectedpapersonanalyticalpsychology_2011_librivox/papersonanalyticalpsychology_28_jung_64kb.mp3"
      },
      {
        "id": "jung-29",
        "title": "CHAPTER XIII The Content of the Psychoses: Introduction; Part I, Part 1",
        "reader": "Owlivia",
        "seconds": 1426,
        "url": "https://www.archive.org/download/collectedpapersonanalyticalpsychology_2011_librivox/papersonanalyticalpsychology_29_jung_64kb.mp3"
      },
      {
        "id": "jung-30",
        "title": "CHAPTER XIII The Content of the Psychoses: Part I, Part 2",
        "reader": "Joshua Paul Seeger",
        "seconds": 2492,
        "url": "https://www.archive.org/download/collectedpapersonanalyticalpsychology_2011_librivox/papersonanalyticalpsychology_30_jung_64kb.mp3"
      },
      {
        "id": "jung-31",
        "title": "CHAPTER XIII The Content of the Psychoses: Part II",
        "reader": "Owlivia",
        "seconds": 2085,
        "url": "https://www.archive.org/download/collectedpapersonanalyticalpsychology_2011_librivox/papersonanalyticalpsychology_31_jung_64kb.mp3"
      },
      {
        "id": "jung-32",
        "title": "CHAPTER XIV Foreword; The Psychology of the Unconscious Processes: I. The Beginning of Psychoanalysis",
        "reader": "Owlivia",
        "seconds": 1684,
        "url": "https://www.archive.org/download/collectedpapersonanalyticalpsychology_2011_librivox/papersonanalyticalpsychology_32_jung_64kb.mp3"
      },
      {
        "id": "jung-33",
        "title": "CHAPTER XIV The Psychology of the Unconscious Processes: II. The Sexual Theory",
        "reader": "Joshua Paul Seeger",
        "seconds": 2210,
        "url": "https://www.archive.org/download/collectedpapersonanalyticalpsychology_2011_librivox/papersonanalyticalpsychology_33_jung_64kb.mp3"
      },
      {
        "id": "jung-34",
        "title": "CHAPTER XIV The Psychology of the Unconscious Processes: III. The Other Viewpoint: the Will to Power",
        "reader": "Owlivia",
        "seconds": 1330,
        "url": "https://www.archive.org/download/collectedpapersonanalyticalpsychology_2011_librivox/papersonanalyticalpsychology_34_jung_64kb.mp3"
      },
      {
        "id": "jung-35",
        "title": "CHAPTER XIV The Psychology of the Unconscious Processes: IV. The Two Types of Psychology",
        "reader": "Courtney Miller",
        "seconds": 2098,
        "url": "https://www.archive.org/download/collectedpapersonanalyticalpsychology_2011_librivox/papersonanalyticalpsychology_35_jung_64kb.mp3"
      },
      {
        "id": "jung-36",
        "title": "CHAPTER XIV The Psychology of the Unconscious Processes: V. The Personal and the Impersonal Unconscious",
        "reader": "Owlivia",
        "seconds": 1140,
        "url": "https://www.archive.org/download/collectedpapersonanalyticalpsychology_2011_librivox/papersonanalyticalpsychology_36_jung_64kb.mp3"
      },
      {
        "id": "jung-37",
        "title": "CHAPTER XIV The Psychology of the Unconscious Processes: VI.—The Synthetic or Constructive Method; VII. Analytical (Causal-reductive) Interpretation; VIII.—The Synthetic (Constructive) Interpretation",
        "reader": "Fernando Borrego",
        "seconds": 1339,
        "url": "https://www.archive.org/download/collectedpapersonanalyticalpsychology_2011_librivox/papersonanalyticalpsychology_37_jung_64kb.mp3"
      },
      {
        "id": "jung-38",
        "title": "CHAPTER XIV The Psychology of the Unconscious Processes: IX. The Dominants of the Super-personal Unconscious",
        "reader": "AJBinney",
        "seconds": 1444,
        "url": "https://www.archive.org/download/collectedpapersonanalyticalpsychology_2011_librivox/papersonanalyticalpsychology_38_jung_64kb.mp3"
      },
      {
        "id": "jung-39",
        "title": "CHAPTER XIV The Psychology of the Unconscious Processes: X. The Development of the Types of Introversion and Extroversion; XI. General Remarks on the Therapy; Conclusion",
        "reader": "Ti",
        "seconds": 1140,
        "url": "https://www.archive.org/download/collectedpapersonanalyticalpsychology_2011_librivox/papersonanalyticalpsychology_39_jung_64kb.mp3"
      },
      {
        "id": "jung-40",
        "title": "CHAPTER XV The Concept of the Unconscious: I. The Distinction between the Personal and Impersonal Unconscious; II. The Consequences of Assimilation of the Unconscious",
        "reader": "Kurt",
        "seconds": 1702,
        "url": "https://www.archive.org/download/collectedpapersonanalyticalpsychology_2011_librivox/papersonanalyticalpsychology_40_jung_64kb.mp3"
      },
      {
        "id": "jung-41",
        "title": "CHAPTER XV The Concept of the Unconscious: III. The Individual as an Excerpt of the Collective Psyche; IV. Endeavours to free the Individuality from the Collective Psyche",
        "reader": "Kurt",
        "seconds": 1102,
        "url": "https://www.archive.org/download/collectedpapersonanalyticalpsychology_2011_librivox/papersonanalyticalpsychology_41_jung_64kb.mp3"
      },
      {
        "id": "jung-42",
        "title": "CHAPTER XV The Concept of the Unconscious: V. Leading Principles for the Treatment of Collective Psyche; Summary",
        "reader": "Kurt",
        "seconds": 1646,
        "url": "https://www.archive.org/download/collectedpapersonanalyticalpsychology_2011_librivox/papersonanalyticalpsychology_42_jung_64kb.mp3"
      }
    ]
  },
  {
    "id": "james",
    "thinker": "William James",
    "title": "Varieties of Religious Experience",
    "source": "https://librivox.org/varieties-of-religious-experience-by-william-james/",
    "tracks": [
      {
        "id": "james-00",
        "title": "Preface",
        "reader": "musil",
        "seconds": 1038,
        "url": "https://www.archive.org/download/religious_experience_1008_librivox/religiousexperience_00_james_64kb.mp3"
      },
      {
        "id": "james-01",
        "title": "Lecture I - Religion and Neurology",
        "reader": "JoeD",
        "seconds": 3615,
        "url": "https://www.archive.org/download/religious_experience_1008_librivox/religiousexperience_01_james_64kb.mp3"
      },
      {
        "id": "james-02",
        "title": "Lecture 2 - Circumscription of the Topic",
        "reader": "JoeD",
        "seconds": 3850,
        "url": "https://www.archive.org/download/religious_experience_1008_librivox/religiousexperience_02_james_64kb.mp3"
      },
      {
        "id": "james-03",
        "title": "Lecture 3 - The Reality of the Unseen",
        "reader": "JoeD",
        "seconds": 3859,
        "url": "https://www.archive.org/download/religious_experience_1008_librivox/religiousexperience_03_james_64kb.mp3"
      },
      {
        "id": "james-04",
        "title": "Lecture 4 - The Religion of Healthy-Mindedness",
        "reader": "JoeD",
        "seconds": 3725,
        "url": "https://www.archive.org/download/religious_experience_1008_librivox/religiousexperience_04_james_64kb.mp3"
      },
      {
        "id": "james-05",
        "title": "Lecture 5 - The Religion of Healthy-Mindedness",
        "reader": "JoeD",
        "seconds": 4131,
        "url": "https://www.archive.org/download/religious_experience_1008_librivox/religiousexperience_05_james_64kb.mp3"
      },
      {
        "id": "james-06",
        "title": "Lecture 6 - The Sick Soul",
        "reader": "JoeD",
        "seconds": 3218,
        "url": "https://www.archive.org/download/religious_experience_1008_librivox/religiousexperience_06_james_64kb.mp3"
      },
      {
        "id": "james-07",
        "title": "Lecture 7 - The Sick Soul",
        "reader": "JoeD",
        "seconds": 2828,
        "url": "https://www.archive.org/download/religious_experience_1008_librivox/religiousexperience_07_james_64kb.mp3"
      },
      {
        "id": "james-08",
        "title": "Lecture 8 - The Divided Self, and the Process of its Unification",
        "reader": "JoeD",
        "seconds": 3667,
        "url": "https://www.archive.org/download/religious_experience_1008_librivox/religiousexperience_08_james_64kb.mp3"
      },
      {
        "id": "james-09",
        "title": "Lecture 9 - Conversion",
        "reader": "JoeD",
        "seconds": 4096,
        "url": "https://www.archive.org/download/religious_experience_1008_librivox/religiousexperience_09_james_64kb.mp3"
      },
      {
        "id": "james-10",
        "title": "Lecture 10 part 1 - Conversion - Concluded",
        "reader": "JoeD",
        "seconds": 3220,
        "url": "https://www.archive.org/download/religious_experience_1008_librivox/religiousexperience_10_james-part1_64kb.mp3"
      },
      {
        "id": "james-11",
        "title": "Lecture 10 part 2 - Conversion - Concluded",
        "reader": "JoeD",
        "seconds": 3111,
        "url": "https://www.archive.org/download/religious_experience_1008_librivox/religiousexperience_10_james-part2_64kb.mp3"
      },
      {
        "id": "james-12",
        "title": "Lecture 11 - Saintliness",
        "reader": "JoeD",
        "seconds": 4121,
        "url": "https://www.archive.org/download/religious_experience_1008_librivox/religiousexperience_11_james_64kb.mp3"
      },
      {
        "id": "james-13",
        "title": "Lecture 12 - Saintliness",
        "reader": "JoeD",
        "seconds": 3806,
        "url": "https://www.archive.org/download/religious_experience_1008_librivox/religiousexperience_12_james_64kb.mp3"
      },
      {
        "id": "james-14",
        "title": "Lecture 13 - Saintliness",
        "reader": "JoeD",
        "seconds": 2285,
        "url": "https://www.archive.org/download/religious_experience_1008_librivox/religiousexperience_13_james_64kb.mp3"
      },
      {
        "id": "james-15",
        "title": "Lecture 14 - The Value of Saintliness",
        "reader": "JoeD",
        "seconds": 3163,
        "url": "https://www.archive.org/download/religious_experience_1008_librivox/religiousexperience_14_james_64kb.mp3"
      },
      {
        "id": "james-16",
        "title": "Lecture 15 - The Value of Saintliness",
        "reader": "JoeD",
        "seconds": 4343,
        "url": "https://www.archive.org/download/religious_experience_1008_librivox/religiousexperience_15_james_64kb.mp3"
      },
      {
        "id": "james-17",
        "title": "Lecture 16 - Mysticism",
        "reader": "JoeD",
        "seconds": 4515,
        "url": "https://www.archive.org/download/religious_experience_1008_librivox/religiousexperience_16_james_64kb.mp3"
      },
      {
        "id": "james-18",
        "title": "Lecture 17 - Mysticism",
        "reader": "JoeD",
        "seconds": 3469,
        "url": "https://www.archive.org/download/religious_experience_1008_librivox/religiousexperience_17_james_64kb.mp3"
      },
      {
        "id": "james-19",
        "title": "Lecture 18 - Philosophy",
        "reader": "JoeD",
        "seconds": 3977,
        "url": "https://www.archive.org/download/religious_experience_1008_librivox/religiousexperience_18_james_64kb.mp3"
      },
      {
        "id": "james-20",
        "title": "Lecture 19 - Other Characteristics",
        "reader": "JoeD",
        "seconds": 3930,
        "url": "https://www.archive.org/download/religious_experience_1008_librivox/religiousexperience_19_james_64kb.mp3"
      },
      {
        "id": "james-21",
        "title": "Lecture 20 Part 1 - Conclusions",
        "reader": "JoeD",
        "seconds": 2247,
        "url": "https://www.archive.org/download/religious_experience_1008_librivox/religiousexperience_20_james-part1_64kb.mp3"
      },
      {
        "id": "james-22",
        "title": "Lecture 20 Part 2 - Conclusions",
        "reader": "JoeD",
        "seconds": 3352,
        "url": "https://www.archive.org/download/religious_experience_1008_librivox/religiousexperience_20_james-part2_64kb.mp3"
      },
      {
        "id": "james-23",
        "title": "Postscript",
        "reader": "JoeD",
        "seconds": 1020,
        "url": "https://www.archive.org/download/religious_experience_1008_librivox/religiousexperience_21_james_64kb.mp3"
      }
    ]
  },
  {
    "id": "meditations",
    "thinker": "Marcus Aurelius",
    "title": "The Meditations",
    "source": "https://librivox.org/the-meditations-of-marcus-aurelius/",
    "tracks": [
      {
        "id": "meditations-00",
        "title": "Introduction",
        "reader": "Aegist",
        "seconds": 167,
        "url": "https://www.archive.org/download/meditations_0708_librivox/meditations_00_marcusaurelius_64kb.mp3"
      },
      {
        "id": "meditations-01",
        "title": "Chapter 1",
        "reader": "Kevin McAsh",
        "seconds": 985,
        "url": "https://www.archive.org/download/meditations_0708_librivox/meditations_01_marcusaurelius_64kb.mp3"
      },
      {
        "id": "meditations-02",
        "title": "Chapter 2",
        "reader": "Kevin McAsh",
        "seconds": 829,
        "url": "https://www.archive.org/download/meditations_0708_librivox/meditations_02_marcusaurelius_64kb.mp3"
      },
      {
        "id": "meditations-03",
        "title": "Chapter 3",
        "reader": "Aegist",
        "seconds": 1060,
        "url": "https://www.archive.org/download/meditations_0708_librivox/meditations_03_marcusaurelius_64kb.mp3"
      },
      {
        "id": "meditations-04",
        "title": "Chapter 4",
        "reader": "davyobrian",
        "seconds": 1725,
        "url": "https://www.archive.org/download/meditations_0708_librivox/meditations_04_marcusaurelius_64kb.mp3"
      },
      {
        "id": "meditations-05",
        "title": "Chapter 5",
        "reader": "Cicorée",
        "seconds": 1956,
        "url": "https://www.archive.org/download/meditations_0708_librivox/meditations_05_marcusaurelius_64kb.mp3"
      },
      {
        "id": "meditations-06",
        "title": "Chapter 6",
        "reader": "ontheroad",
        "seconds": 1663,
        "url": "https://www.archive.org/download/meditations_0708_librivox/meditations_06_marcusaurelius_64kb.mp3"
      },
      {
        "id": "meditations-07",
        "title": "Chapter 7",
        "reader": "davyobrian",
        "seconds": 1957,
        "url": "https://www.archive.org/download/meditations_0708_librivox/meditations_07_marcusaurelius_64kb.mp3"
      },
      {
        "id": "meditations-08",
        "title": "Chapter 8",
        "reader": "Fr. Richard Zeile of Detroit",
        "seconds": 2159,
        "url": "https://www.archive.org/download/meditations_0708_librivox/meditations_08_marcusaurelius_64kb.mp3"
      },
      {
        "id": "meditations-09",
        "title": "Chapter 9",
        "reader": "Fr. Richard Zeile of Detroit",
        "seconds": 1969,
        "url": "https://www.archive.org/download/meditations_0708_librivox/meditations_09_marcusaurelius_64kb.mp3"
      },
      {
        "id": "meditations-10",
        "title": "Chapter 10",
        "reader": "ML Cohen",
        "seconds": 1716,
        "url": "https://www.archive.org/download/meditations_0708_librivox/meditations_10_marcusaurelius_64kb.mp3"
      },
      {
        "id": "meditations-11",
        "title": "Chapter 11",
        "reader": "Leon Mire",
        "seconds": 1543,
        "url": "https://www.archive.org/download/meditations_0708_librivox/meditations_11_marcusaurelius_64kb.mp3"
      },
      {
        "id": "meditations-12",
        "title": "Chapter 12",
        "reader": "Leon Mire",
        "seconds": 1372,
        "url": "https://www.archive.org/download/meditations_0708_librivox/meditations_12_marcusaurelius_64kb.mp3"
      },
      {
        "id": "meditations-13",
        "title": "M. Aurelius Antoninus",
        "reader": "Leon Mire",
        "seconds": 2575,
        "url": "https://www.archive.org/download/meditations_0708_librivox/meditations_13_marcusaurelius_64kb.mp3"
      },
      {
        "id": "meditations-14",
        "title": "The Philosophy of Marcus Aurelius",
        "reader": "ML Cohen",
        "seconds": 3484,
        "url": "https://www.archive.org/download/meditations_0708_librivox/meditations_14_marcusaurelius_64kb.mp3"
      }
    ]
  },
  {
    "id": "tao",
    "thinker": "Lao Tzu",
    "title": "The Tao Teh King",
    "source": "https://librivox.org/the-tao-teh-king-by-lao-tze/",
    "tracks": [
      {
        "id": "tao-01",
        "title": "Chapters 1-9",
        "reader": "Eric S. Piotrowski",
        "seconds": 536,
        "url": "https://www.archive.org/download/tao_teh_king_librivox/tao_teh_king_01-09_lao-tze_64kb.mp3"
      },
      {
        "id": "tao-02",
        "title": "Chapters 10-18",
        "reader": "Eric S. Piotrowski",
        "seconds": 619,
        "url": "https://www.archive.org/download/tao_teh_king_librivox/tao_teh_king_10-18_lao-tze_64kb.mp3"
      },
      {
        "id": "tao-03",
        "title": "Chapters 19-27",
        "reader": "Eric S. Piotrowski",
        "seconds": 648,
        "url": "https://www.archive.org/download/tao_teh_king_librivox/tao_teh_king_19-27_lao-tze_64kb.mp3"
      },
      {
        "id": "tao-04",
        "title": "Chapters 28-37",
        "reader": "Eric S. Piotrowski",
        "seconds": 673,
        "url": "https://www.archive.org/download/tao_teh_king_librivox/tao_teh_king_28-37_lao-tze_64kb.mp3"
      },
      {
        "id": "tao-05",
        "title": "Chapters 38-45",
        "reader": "Eric S. Piotrowski",
        "seconds": 625,
        "url": "https://www.archive.org/download/tao_teh_king_librivox/tao_teh_king_38-45_lao-tze_64kb.mp3"
      },
      {
        "id": "tao-06",
        "title": "Chapters 46-54",
        "reader": "Eric S. Piotrowski",
        "seconds": 616,
        "url": "https://www.archive.org/download/tao_teh_king_librivox/tao_teh_king_46-54_lao-tze_64kb.mp3"
      },
      {
        "id": "tao-07",
        "title": "Chapters 55-63",
        "reader": "Eric S. Piotrowski",
        "seconds": 729,
        "url": "https://www.archive.org/download/tao_teh_king_librivox/tao_teh_king_55-63_lao-tze_64kb.mp3"
      },
      {
        "id": "tao-08",
        "title": "Chapters 64-72",
        "reader": "Eric S. Piotrowski",
        "seconds": 621,
        "url": "https://www.archive.org/download/tao_teh_king_librivox/tao_teh_king_64-72_lao-tze_64kb.mp3"
      },
      {
        "id": "tao-09",
        "title": "Chapters 73-81",
        "reader": "Eric S. Piotrowski",
        "seconds": 626,
        "url": "https://www.archive.org/download/tao_teh_king_librivox/tao_teh_king_73-81_lao-tze_64kb.mp3"
      }
    ]
  },
  {
    "id": "plato",
    "thinker": "Plato",
    "title": "Apology of Socrates",
    "source": "https://librivox.org/apology-by-plato/",
    "tracks": [
      {
        "id": "plato-01",
        "title": "Part 1",
        "reader": "Bob Neufeld",
        "seconds": 2647,
        "url": "https://www.archive.org/download/apology_plato_bn_librivox/apology_01_plato_64kb.mp3"
      },
      {
        "id": "plato-02",
        "title": "Part 2",
        "reader": "Bob Neufeld",
        "seconds": 2115,
        "url": "https://www.archive.org/download/apology_plato_bn_librivox/apology_02_plato_64kb.mp3"
      }
    ]
  },
  {
    "id": "epictetus",
    "thinker": "Epictetus",
    "title": "The Enchiridion",
    "source": "https://librivox.org/the-enchiridion-by-epictetus/",
    "tracks": [
      {
        "id": "epictetus-01",
        "title": "Chapters 1–10",
        "reader": "John Pederson",
        "seconds": 500,
        "url": "https://www.archive.org/download/enchiridion_2006_librivox/enchiridion_01_epictetus_64kb.mp3"
      },
      {
        "id": "epictetus-02",
        "title": "Chapters 11–20",
        "reader": "John Pederson",
        "seconds": 415,
        "url": "https://www.archive.org/download/enchiridion_2006_librivox/enchiridion_02_epictetus_64kb.mp3"
      },
      {
        "id": "epictetus-03",
        "title": "Chapters 21–30",
        "reader": "John Pederson",
        "seconds": 648,
        "url": "https://www.archive.org/download/enchiridion_2006_librivox/enchiridion_03_epictetus_64kb.mp3"
      },
      {
        "id": "epictetus-04",
        "title": "Chapters 31–40",
        "reader": "John Pederson",
        "seconds": 648,
        "url": "https://www.archive.org/download/enchiridion_2006_librivox/enchiridion_04_epictetus_64kb.mp3"
      },
      {
        "id": "epictetus-05",
        "title": "Chapters 41–53",
        "reader": "John Pederson",
        "seconds": 615,
        "url": "https://www.archive.org/download/enchiridion_2006_librivox/enchiridion_05_epictetus_64kb.mp3"
      }
    ]
  },
  {
    "id": "tea",
    "thinker": "Kakuzō Okakura",
    "title": "The Book of Tea",
    "source": "https://librivox.org/the-book-of-tea-by-okakura-kakuzo/",
    "tracks": [
      {
        "id": "tea-01",
        "title": "Chapters 1–2",
        "reader": "Mike Rosenlof",
        "seconds": 2199,
        "url": "https://www.archive.org/download/book_of_tea_librivox/bookoftea_1-2_kakuzo_64kb.mp3"
      },
      {
        "id": "tea-02",
        "title": "Chapter 3",
        "reader": "Mike Rosenlof",
        "seconds": 1250,
        "url": "https://www.archive.org/download/book_of_tea_librivox/bookoftea_3_kakuzo_64kb.mp3"
      },
      {
        "id": "tea-03",
        "title": "Chapter 4",
        "reader": "Mike Rosenlof",
        "seconds": 1371,
        "url": "https://www.archive.org/download/book_of_tea_librivox/bookoftea_4_kakuzo_64kb.mp3"
      },
      {
        "id": "tea-04",
        "title": "Chapter 5",
        "reader": "Mike Rosenlof",
        "seconds": 915,
        "url": "https://www.archive.org/download/book_of_tea_librivox/bookoftea_5_kakuzo_64kb.mp3"
      },
      {
        "id": "tea-05",
        "title": "Chapter 6",
        "reader": "Mike Rosenlof",
        "seconds": 1235,
        "url": "https://www.archive.org/download/book_of_tea_librivox/bookoftea_6_kakuzo_64kb.mp3"
      },
      {
        "id": "tea-06",
        "title": "Chapter 7",
        "reader": "Mike Rosenlof",
        "seconds": 530,
        "url": "https://www.archive.org/download/book_of_tea_librivox/bookoftea_7_kakuzo_64kb.mp3"
      }
    ]
  },
  {
    "id": "sidelights",
    "thinker": "Albert Einstein",
    "title": "Sidelights on Relativity",
    "source": "https://librivox.org/sidelights-on-relativity-by-albert-einstein/",
    "tracks": [
      {
        "id": "sidelights-01",
        "title": "Ether and the Theory of Relativity",
        "reader": "Paul Adams",
        "seconds": 1606,
        "url": "https://www.archive.org/download/sidelights_relativity_pa_librivox/sidelightsonrelativity_1_einstein_64kb.mp3"
      },
      {
        "id": "sidelights-02",
        "title": "Geometry and Experience",
        "reader": "Paul Adams",
        "seconds": 2218,
        "url": "https://www.archive.org/download/sidelights_relativity_pa_librivox/sidelightsonrelativity_2_einstein_64kb.mp3"
      }
    ]
  },
  {
    "id": "relativity",
    "thinker": "Albert Einstein",
    "title": "Relativity: The Special and General Theory",
    "source": "https://librivox.org/relativity-by-albert-einstein/",
    "tracks": [
      {
        "id": "relativity-00",
        "title": "Preface",
        "reader": "featherheadfop",
        "seconds": 130,
        "url": "https://www.archive.org/download/relativity_librivox/relativity_00_einstein_64kb.mp3"
      },
      {
        "id": "relativity-01",
        "title": "Chapters 1–3: Space and coordinates",
        "reader": "featherheadfop",
        "seconds": 895,
        "url": "https://www.archive.org/download/relativity_librivox/relativity_01-03_einstein_64kb.mp3"
      },
      {
        "id": "relativity-02",
        "title": "Chapters 4–6: Galilean coordinates and relativity",
        "reader": "Linda Leu",
        "seconds": 638,
        "url": "https://www.archive.org/download/relativity_librivox/relativity_04-06_einstein_64kb.mp3"
      },
      {
        "id": "relativity-03",
        "title": "Chapters 7–9: Light, time and simultaneity",
        "reader": "Peter Eastman",
        "seconds": 1233,
        "url": "https://www.archive.org/download/relativity_librivox/relativity_07-09_einstein_64kb.mp3"
      },
      {
        "id": "relativity-04",
        "title": "Chapters 10–12: Distance and Lorentz transformations",
        "reader": "David Barnes",
        "seconds": 1030,
        "url": "https://www.archive.org/download/relativity_librivox/relativity_10-12_einstein_64kb.mp3"
      },
      {
        "id": "relativity-05",
        "title": "Chapters 13–15: Velocity and special relativity",
        "reader": "Linda Leu",
        "seconds": 1151,
        "url": "https://www.archive.org/download/relativity_librivox/relativity_13-15_einstein_64kb.mp3"
      },
      {
        "id": "relativity-06",
        "title": "Chapters 16–17: Experience and Minkowski space",
        "reader": "featherheadfop",
        "seconds": 862,
        "url": "https://www.archive.org/download/relativity_librivox/relativity_16-17_einstein_64kb.mp3"
      },
      {
        "id": "relativity-07",
        "title": "Chapters 18–20: General relativity and gravity",
        "reader": "Laurie Anne Walden",
        "seconds": 1178,
        "url": "https://www.archive.org/download/relativity_librivox/relativity_18-20_einstein_64kb.mp3"
      },
      {
        "id": "relativity-08",
        "title": "Chapters 21–23: Classical mechanics and rotating frames",
        "reader": "Annie Coleman Rothenberg",
        "seconds": 1254,
        "url": "https://www.archive.org/download/relativity_librivox/relativity_21-23_einstein_64kb.mp3"
      },
      {
        "id": "relativity-09",
        "title": "Chapters 24–26: Geometry and spacetime",
        "reader": "Meredith Hughes",
        "seconds": 1091,
        "url": "https://www.archive.org/download/relativity_librivox/relativity_24-26_einstein_64kb.mp3"
      },
      {
        "id": "relativity-10",
        "title": "Chapters 27–29: General relativity and gravitation",
        "reader": "David Barnes",
        "seconds": 1290,
        "url": "https://www.archive.org/download/relativity_librivox/relativity_27-29_einstein_64kb.mp3"
      },
      {
        "id": "relativity-11",
        "title": "Chapters 30–32: The universe",
        "reader": "Linda Leu",
        "seconds": 1166,
        "url": "https://www.archive.org/download/relativity_librivox/relativity_30-32_einstein_64kb.mp3"
      },
      {
        "id": "relativity-12",
        "title": "Appendix III",
        "reader": "ML Cohen",
        "seconds": 1282,
        "url": "https://www.archive.org/download/relativity_librivox/relativity_33_einstein_64kb.mp3"
      }
    ]
  },
  {
    "id": "russell",
    "thinker": "Bertrand Russell",
    "title": "The Problems of Philosophy",
    "source": "https://librivox.org/the-problems-of-philosophy-by-bertrand-russell/",
    "tracks": [
      {
        "id": "russell-01",
        "title": "Preface and Chapter I: Appearance and Reality",
        "reader": "Leon Mire",
        "seconds": 1070,
        "url": "https://www.archive.org/download/problems_of_philosophy_librivox/problemsofphilosophy_01_russell_64kb.mp3"
      },
      {
        "id": "russell-02",
        "title": "II: The Existence of Matter",
        "reader": "Accent",
        "seconds": 1194,
        "url": "https://www.archive.org/download/problems_of_philosophy_librivox/problemsofphilosophy_02_russell_64kb.mp3"
      },
      {
        "id": "russell-03",
        "title": "III: The Nature of Matter",
        "reader": "Accent",
        "seconds": 1200,
        "url": "https://www.archive.org/download/problems_of_philosophy_librivox/problemsofphilosophy_03_russell_64kb.mp3"
      },
      {
        "id": "russell-04",
        "title": "IV: Idealism",
        "reader": "Rich Meyers",
        "seconds": 972,
        "url": "https://www.archive.org/download/problems_of_philosophy_librivox/problemsofphilosophy_04_russell_64kb.mp3"
      },
      {
        "id": "russell-05",
        "title": "V: Knowledge by Acquaintance and Description",
        "reader": "Nathalie J.",
        "seconds": 1695,
        "url": "https://www.archive.org/download/problems_of_philosophy_librivox/problemsofphilosophy_05_russell_64kb.mp3"
      },
      {
        "id": "russell-06",
        "title": "VI: On Induction",
        "reader": "Jim Eastman",
        "seconds": 1002,
        "url": "https://www.archive.org/download/problems_of_philosophy_librivox/problemsofphilosophy_06_russell_64kb.mp3"
      },
      {
        "id": "russell-07",
        "title": "VII: Knowledge of General Principles",
        "reader": "Professor Chronotis",
        "seconds": 1016,
        "url": "https://www.archive.org/download/problems_of_philosophy_librivox/problemsofphilosophy_07_russell_64kb.mp3"
      },
      {
        "id": "russell-08",
        "title": "VIII: A Priori Knowledge",
        "reader": "ML Cohen",
        "seconds": 967,
        "url": "https://www.archive.org/download/problems_of_philosophy_librivox/problemsofphilosophy_08_russell_64kb.mp3"
      },
      {
        "id": "russell-09",
        "title": "IX: The World of Universals",
        "reader": "Chris Masterson",
        "seconds": 1264,
        "url": "https://www.archive.org/download/problems_of_philosophy_librivox/problemsofphilosophy_09_russell_64kb.mp3"
      },
      {
        "id": "russell-10",
        "title": "X: Knowledge of Universals",
        "reader": "Chris Masterson",
        "seconds": 1186,
        "url": "https://www.archive.org/download/problems_of_philosophy_librivox/problemsofphilosophy_10_russell_64kb.mp3"
      },
      {
        "id": "russell-11",
        "title": "XI: Intuitive Knowledge",
        "reader": "Robert Scott",
        "seconds": 1253,
        "url": "https://www.archive.org/download/problems_of_philosophy_librivox/problemsofphilosophy_11_russell_64kb.mp3"
      },
      {
        "id": "russell-12",
        "title": "XII: Truth and Falsehood",
        "reader": "Professor Chronotis",
        "seconds": 1061,
        "url": "https://www.archive.org/download/problems_of_philosophy_librivox/problemsofphilosophy_12_russell_64kb.mp3"
      },
      {
        "id": "russell-13",
        "title": "XIII: Knowledge, Error, and Probable Opinion",
        "reader": "Chris Masterson",
        "seconds": 1308,
        "url": "https://www.archive.org/download/problems_of_philosophy_librivox/problemsofphilosophy_13_russell_64kb.mp3"
      },
      {
        "id": "russell-14",
        "title": "XIV: Limits of Philosophical Knowledge",
        "reader": "Jacob Miller",
        "seconds": 1260,
        "url": "https://www.archive.org/download/problems_of_philosophy_librivox/problemsofphilosophy_14_russell_64kb.mp3"
      },
      {
        "id": "russell-15",
        "title": "XV: The Value of Philosophy",
        "reader": "Leon Mire",
        "seconds": 988,
        "url": "https://www.archive.org/download/problems_of_philosophy_librivox/problemsofphilosophy_15_russell_64kb.mp3"
      }
    ]
  },
  ...bedtimeShelves,
  ...echoShelves
];
export function editionEntries(e:Edition):Entry[]{return e.tracks.map(t=>{const u=new URL(t.url);if(u.protocol!=='https:'||u.hostname!=='www.archive.org'||!u.pathname.startsWith('/download/')||!u.pathname.endsWith('_64kb.mp3')||!Number.isInteger(t.seconds)||t.seconds<=0)throw new Error('Unexpected source track');const entry:Entry={id:t.id,title:e.title+' · '+t.title,thinker:e.thinker,kind:'human-narration',rights:'public-domain-us',sourceUrl:e.source,mediaUrl:t.url,attribution:'LibriVox human reader: '+t.reader+(e.translator?' · translated by '+e.translator:(({jung:' · translated by Constance Ellen Long',meditations:' · translated by George Long',tao:' · translated by James Legge',plato:' · translated by Benjamin Jowett',epictetus:' · translated by Percy Ewing Matheson',relativity:' · translated by Robert W. Lawson'} as Record<string,string>)[e.id]??'')),rightsEvidence:'LibriVox catalog states recordings are public domain in the USA; verify local rights elsewhere. '+(e.inspected??(e.shelf?'2026-12-28.':['epictetus','tea','sidelights','relativity','russell'].includes(e.id)?'2026-12-27.':'2026-12-20.'))};if(!validEntry(entry))throw new Error('Invalid source provenance');return entry;});}
export const editionGroups = ['Original library','Shadow and self','Nature and the hills','Bridge builders','Wonder with receipts','Keys of mind','Liberty, verse, and the candle'].map(name=>({name, editions:editions.filter(e=>(e.shelf??'Original library')===name)}));
export const catalog:Entry[]=editions.flatMap(editionEntries);
export const providerLinks:Entry[]=[{id:'watts-official',title:'Official listening and streaming',thinker:'Alan Watts',kind:'historical-recording',rights:'provider-link-only',sourceUrl:'https://alanwatts.org/watts-streaming',mediaUrl:null,attribution:'Alan Watts Organization; provider controls access and recording provenance',rightsEvidence:'Official provider link only; no direct playback, download or redistribution permission asserted.'},{id:'ram-dass-official',title:'Here and Now podcast archive',thinker:'Ram Dass',kind:'historical-recording',rights:'provider-link-only',sourceUrl:'https://www.ramdass.org/format/ram-dass-here-and-now-podcast/',mediaUrl:null,attribution:'Ram Dass official podcast archive; verify individual episode content at provider',rightsEvidence:'Official provider link only; no media extraction or direct playback permission asserted.'}];
export function editionQueue(ids:string[],chosen:string[],replace=false):string[]{return [...new Set(replace?chosen:[...ids,...chosen])];}

// Solo readings selected for continuity of narrator, not measured sleep efficacy.
export const bedtimeQueue= ['tea','epictetus','tao','sidelights'].flatMap(id=>editions.find(e=>e.id===id)!.tracks.map(t=>t.id));

export const listeningModes:{id:string;name:string;blurb:string;minutes:number|null;editionIds:string[]}[]=[
  {id:'morning',name:'Morning contemplation',blurb:'The Enchiridion, As a Man Thinketh, and The Majesty of Calmness. Replaces the queue and starts a 45-minute timer. For waking attention, not sleep learning.',minutes:45,editionIds:['epictetus','thinketh','calmness']},
  {id:'focus',name:'Deep focus',blurb:'The Meditations, then The Kybalion. Replaces the queue. No timer.',minutes:null,editionIds:['meditations','kybalion']},
  {id:'walk',name:'Walk with the hills',blurb:'The Book of Tea, the Dhammapada, and the Rubaiyat. Replaces the queue. No timer.',minutes:null,editionIds:['tea','dhammapada','rubaiyat']},
];
export function modeTrackIds(editionIds:string[]):string[]{return editionIds.flatMap(id=>{const e=editions.find(x=>x.id===id);if(!e)throw new Error('Missing mode edition');return e.tracks.map(t=>t.id);});}
