import { projects } from "@/data/projects";

// `photo` is the number in the gallery's file names, e.g. 21 is f/021.jpg.
export type StoryPhoto = { photo: number; alt: string };

export type StorySection = {
  heading: string;
  paragraphs: string[];
  rows: StoryPhoto[][];
};

export type Story = {
  slug: string;
  project: string; // slug in src/data/projects.ts
  title: string;
  metaTitle: string;
  description: string;
  venue: string;
  date: string;
  hero: StoryPhoto;
  intro: string[];
  guide: { label: string; href: string };
  sections: StorySection[];
};

export const stories: Story[] = [
  {
    slug: "tenzin-dev-manali-wedding",
    project: "tenzin-dev",
    title: "The Mountain Girl and the Boy from Noida",
    metaTitle: "Destination Wedding in Manali: Tenzin & Dev's Story",
    description:
      "They met at work and married in the mountains. Tenzin and Dev's real wedding at Ashapuri Village, Manali: mehendi, a cloudy-day haldi, pheras and dancing.",
    venue: "Ashapuri Village, Manali",
    date: "2026-12-31",
    hero: {
      photo: 50,
      alt: "Tenzin and Dev under a wide Manali sky as petals fall at their wedding",
    },
    intro: [
      "Tenzin is a mountain girl from Manali. Dev is from Noida, near Delhi. What brought them together was the office.",
      "They worked together, started dating, and somewhere along the way it turned into love. So when it was time to get married, they did it in her mountains, with a destination wedding at Ashapuri Village in Manali.",
    ],
    guide: {
      label: "Planning a destination wedding in Manali",
      href: "/wedding-photographer-manali/",
    },
    sections: [
      {
        heading: "A marigold mehendi in Manali",
        paragraphs: [
          "Tenzin sat in green against strings of marigold, palms up, showing off her mehendi and laughing.",
          "After dark there was dancing outside, beside a fire and under fairy lights.",
        ],
        rows: [
          [
            { photo: 21, alt: "Tenzin holding out her hands to show her mehendi" },
            { photo: 22, alt: "Tenzin laughing with a guest during the mehendi" },
          ],
          [{ photo: 25, alt: "Guests dancing beside a fire on mehendi night in Manali" }],
        ],
      },
      {
        heading: "A riverside haldi under the clouds",
        paragraphs: [
          "The haldi was out in the open, at a riverside resort with mountains on every side. Bright tassels hung from the trees and there were flowers everywhere you looked.",
          "It was cloudy that day, which only made the yellow and pink stand out more. The two of them started out spotless and ended up covered in haldi and petals.",
        ],
        rows: [
          [{ photo: 48, alt: "Tenzin and Dev seated under colourful tassels before their haldi" }],
          [
            { photo: 3, alt: "Bowls of haldi beside white and yellow flowers" },
            { photo: 15, alt: "Tenzin and Dev hugging, covered in haldi and petals" },
            { photo: 2, alt: "Tenzin smiling among hanging flowers at her haldi" },
          ],
          [{ photo: 38, alt: "Family showering Tenzin and Dev with petals at the haldi" }],
        ],
      },
      {
        heading: "Jaimala, colour and pheras in the mountains",
        paragraphs: [
          "Dev arrived standing up in a white vintage car, in sunglasses, with his people around him. At the jaimala, petals came down and coloured smoke went up, with the mountains behind them.",
          "Then things slowed. The fire was lit, the pheras began, and the two of them sat side by side in yellow shawls, both smiling.",
        ],
        rows: [
          [
            { photo: 37, alt: "Dev arriving at the wedding in a white vintage car" },
            { photo: 18, alt: "Tenzin and Dev beneath a burst of coloured smoke after the jaimala" },
          ],
          [
            { photo: 19, alt: "Tenzin and Dev smiling beside the sacred fire" },
            { photo: 20, alt: "Tenzin with her eyes closed during a wedding ritual" },
          ],
        ],
      },
      {
        heading: "And then everyone danced",
        paragraphs: [
          "The celebrations carried on under a ceiling of lights, with family and friends filling the dance floor.",
        ],
        rows: [
          [{ photo: 32, alt: "Guests dancing in a big circle under fairy lights" }],
          [{ photo: 45, alt: "Friends laughing on the dance floor" }],
        ],
      },
    ],
  },
  {
    slug: "akanksha-amey-triyuginarayan-wedding",
    project: "akanksha-amey",
    title: "Varanasi, Mumbai and a Temple in Between",
    metaTitle: "Triyuginarayan Temple Wedding: Akanksha & Amey's Story",
    description:
      "She is from Varanasi, he is from Mumbai. They married at Triyuginarayan, where Shiva and Parvati are said to have wed, with a haldi in Guptkashi.",
    venue: "Triyuginarayan Temple, Uttarakhand",
    date: "2026-12-31",
    hero: {
      photo: 18,
      alt: "Akanksha and Amey holding hands by a blue and yellow window at Triyuginarayan Temple",
    },
    intro: [
      "Akanksha is from Varanasi, the city of Shiva. Amey is from Mumbai. Theirs is a proper two states love story, and for the wedding they chose a third.",
      "They got married at Triyuginarayan, a stone temple high in the mountains of Uttarakhand. By tradition, this is where Shiva married Parvati, with Vishnu as witness, and the fire from that wedding is said to be burning still. Akanksha and Amey came here especially to be married in the same place.",
    ],
    guide: {
      label: "More on our wedding photography",
      href: "/services/wedding-photography/",
    },
    sections: [
      {
        heading: "Haldi in Guptkashi",
        paragraphs: [
          "The celebrations began in Guptkashi, with the hills for a backdrop. Amey wore yellow, Akanksha wore a skirt with every colour in it, and their families danced them in.",
          "They sat facing each other among the marigolds. There were petals in the air and family all around them.",
        ],
        rows: [
          [{ photo: 7, alt: "Akanksha and Amey throwing petals at each other during their haldi in Guptkashi" }],
          [
            { photo: 5, alt: "Akanksha and Amey dancing into their haldi with family" },
            { photo: 2, alt: "Akanksha and Amey together before the haldi" },
          ],
        ],
      },
      {
        heading: "Mehendi under warm lights",
        paragraphs: [
          "The mehendi was all green drapes and warm bulbs. Afterwards we took a few portraits of the two of them outside, under the hanging lights.",
        ],
        rows: [
          [{ photo: 10, alt: "Akanksha and Amey looking at her mehendi together" }],
          [
            { photo: 11, alt: "Akanksha leaning on Amey under hanging lights" },
            { photo: 12, alt: "Akanksha smiling up at Amey on mehendi night" },
          ],
        ],
      },
      {
        heading: "The wedding at Triyuginarayan Temple",
        paragraphs: [
          "Akanksha wore a deep red saree, Amey a cream sherwani, and both wore long flower garlands. Behind them stood the old stone temple.",
          "We photographed them by the temple at night, heads bowed to each other, and again in daylight against its white walls and blue windows.",
        ],
        rows: [
          [
            { photo: 14, alt: "Akanksha and Amey bowing to each other below Triyuginarayan Temple at night" },
            { photo: 16, alt: "Akanksha and Amey at a painted temple doorway" },
          ],
          [
            { photo: 1, alt: "Akanksha resting her head on Amey's shoulder with the temple behind them" },
            { photo: 21, alt: "Amey twirling Akanksha in the temple courtyard" },
          ],
        ],
      },
      {
        heading: "The reception",
        paragraphs: [
          "For the reception they changed into evening wear, and their guests held up phone lights around them as they danced.",
        ],
        rows: [
          [{ photo: 25, alt: "Guests holding up phone lights as Akanksha and Amey dance" }],
          [{ photo: 26, alt: "Akanksha and Amey in evening wear at their reception" }],
        ],
      },
    ],
  },
  {
    slug: "amit-anuj-taragarh-palace-wedding",
    project: "amit-anuj",
    title: "The Haldi That Ended in the Pool",
    metaTitle: "Taragarh Palace Wedding near Dharamshala: Amit & Anuj",
    description:
      "A businessman from Sundernagar, a doctor and one mutual friend. Amit and Anuj's wedding at Taragarh Palace near Dharamshala, and a haldi that got very wet.",
    venue: "Taragarh Palace, near Dharamshala",
    date: "2026-12-31",
    hero: {
      photo: 1,
      alt: "Amit and Anuj at their haldi with family gathered around them at Taragarh Palace",
    },
    intro: [
      "Amit runs a business in Sundernagar. Anuj is a doctor. They might never have met if it were not for a friend they had in common.",
      "That introduction turned into love, and love turned into a wedding at Taragarh Palace, in the Kangra valley near Dharamshala.",
    ],
    guide: {
      label: "Planning a wedding in Dharamshala",
      href: "/wedding-photographer-dharamshala/",
    },
    sections: [
      {
        heading: "Mehendi and a first dance",
        paragraphs: [
          "Anuj wore blue, with mehendi almost to her elbows and a skirt made for spinning. Amit joined her for a dance under the string lights.",
        ],
        rows: [
          [
            { photo: 2, alt: "Anuj looking down at her mehendi" },
            { photo: 4, alt: "Anuj twirling in a pale blue lehenga" },
            { photo: 7, alt: "Amit dipping Anuj in a dance under string lights" },
          ],
        ],
      },
      {
        heading: "Haldi, flowers and a swimming pool",
        paragraphs: [
          "It began with two big golden tubs, side by side, and family in yellow all around them.",
          "Then came the water, and flowers thrown by the handful. Before it was over, the bride and groom were in the swimming pool, sunglasses on and soaked through, with a dhol playing at the edge.",
        ],
        rows: [
          [
            { photo: 14, alt: "Family pouring water over Amit at the haldi" },
            { photo: 15, alt: "Anuj laughing as she is showered at her haldi" },
          ],
          [{ photo: 19, alt: "Amit and Anuj in the swimming pool after their haldi" }],
          [{ photo: 12, alt: "Amit and Anuj dancing with their families at the haldi" }],
        ],
      },
      {
        heading: "An evening wedding at Taragarh Palace",
        paragraphs: [
          "By evening, everyone had dried off and dressed up. Anuj walked out in red under a canopy of flowers, past sparklers, to where Amit was waiting in white.",
          "They exchanged garlands beneath an arch of pink roses. We finished with a few portraits of the two of them, close together.",
        ],
        rows: [
          [{ photo: 24, alt: "Anuj making her bridal entry past sparklers" }],
          [{ photo: 27, alt: "Amit and Anuj holding hands under an arch of pink roses" }],
          [
            { photo: 22, alt: "Anuj in her red bridal lehenga under a floral canopy" },
            { photo: 30, alt: "Amit and Anuj close together after the wedding" },
          ],
        ],
      },
    ],
  },
  {
    slug: "sofia-sameer-manali-nikah",
    project: "sofia-sameer",
    title: "It Started with a Wooden Plate",
    metaTitle: "Nikah in Manali: Sofia & Sameer's Mountain Wedding",
    description:
      "He first saw her in her Manali café, fixing a wooden plate. Sofia and Sameer's real nikah at Solang Valley Resort, with both families and snowy peaks.",
    venue: "Solang Valley Resort, Manali",
    date: "2026-12-31",
    hero: {
      photo: 31,
      alt: "Sofia twirling in her white bridal outfit as Sameer watches, with snowy Manali peaks behind",
    },
    intro: [
      "Sofia is from Delhi, but she was running her own café in Manali when Sameer walked in. The first time he saw her, she was fixing a wooden plate.",
      "Something clicked. Right there, he had a feeling that this was the person he would marry.",
      "They loved the mountains so much that they came back to Manali for their nikah, at Solang Valley Resort, and both families travelled up with them.",
    ],
    guide: {
      label: "What a destination wedding in Himachal costs",
      href: "/blog/destination-wedding-cost-himachal-pradesh/",
    },
    sections: [
      {
        heading: "Bridal portraits with the mountains",
        paragraphs: [
          "Sofia wore white with gold at her neck and mehendi on her hands. Sameer wore cream. Outside, there was still snow on the peaks and blossom on the trees.",
          "We photographed each of them alone with the mountains first, then together among the blossom.",
        ],
        rows: [
          [
            { photo: 3, alt: "Close portrait of Sofia in her bridal jewellery" },
            { photo: 11, alt: "Sofia in white with a snow-capped mountain behind her" },
            { photo: 21, alt: "Sameer in cream with a snow-capped mountain behind him" },
          ],
          [
            { photo: 8, alt: "Sofia and Sameer sharing a quiet moment outdoors" },
            { photo: 5, alt: "Sofia and Sameer walking under blossom trees" },
          ],
        ],
      },
      {
        heading: "An open-air nikah at Solang Valley Resort",
        paragraphs: [
          "They kept it to one function, the nikah itself, with both families there. Sofia walked down the aisle under a canopy of flowers.",
          "A tall column of flowers stood between the two of them during the nikah. When it was done, they met in front of a curtain of white blooms, Sameer smiling as the flowers parted.",
        ],
        rows: [
          [{ photo: 1, alt: "Guests standing as Sofia walks down the aisle at Solang Valley Resort" }],
          [
            { photo: 18, alt: "Sofia walking in under a canopy of flowers" },
            { photo: 26, alt: "Sameer smiling at Sofia through a curtain of flowers" },
          ],
          [{ photo: 40, alt: "Sofia and Sameer seated either side of a floral column during the nikah" }],
        ],
      },
      {
        heading: "Married, with the mountains watching",
        paragraphs: [
          "We made more portraits of the two of them on the lawn, with the clouds sitting low on the peaks behind.",
        ],
        rows: [
          [
            { photo: 25, alt: "Sofia and Sameer standing close after their nikah" },
            { photo: 34, alt: "Sofia and Sameer embracing with misty mountains behind" },
          ],
        ],
      },
    ],
  },
];

export function getStoryProject(story: Story) {
  const project = projects.find((p) => p.slug === story.project);
  if (!project) throw new Error(`Story ${story.slug}: no project ${story.project}`);
  return project;
}

export function getStoryImages(story: Story) {
  return [story.hero, ...story.sections.flatMap((s) => s.rows.flat())];
}

export function getStoryPhoto(story: Story, photo: number) {
  const found = getStoryProject(story).photos[photo - 1];
  if (!found) throw new Error(`Story ${story.slug}: no photo ${photo}`);
  return found;
}
