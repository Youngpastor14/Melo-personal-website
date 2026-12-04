export type JournalCategory = "Building" | "Technology" | "Entrepreneurship" | "Business";

export type JournalSection = {
  heading?: string;
  paragraphs: string[];
  quote?: string;
};

export type JournalPost = {
  slug: string;
  number: string;
  category: JournalCategory;
  title: string;
  deck: string;
  hook: string;
  date: string;
  readTime: string;
  featured?: boolean;
  sections: JournalSection[];
  takeaway: string;
};

export const JOURNAL_POSTS: JournalPost[] = [
  {
    slug: "clarity-before-creativity",
    number: "01",
    category: "Building",
    title: "Why clarity has to come before creativity",
    deck: "How throwing away three weeks of design work taught me what creativity is really for.",
    hook: "At 2:14 a.m., the screen looked like a work of art. By 9:30 the next morning, one honest question from a real user tore the whole thing apart.",
    date: "November 2026",
    readTime: "4 min read",
    featured: true,
    sections: [
      {
        paragraphs: [
          "At 2:14 a.m., the screen looked like a work of art. The fonts sat nicely on the page. Every button moved smoothly when you hovered over it. I leaned back in my chair, tired and proud, sure that we had just built something people would love.",
          "Seven hours later, I sat down to show it to a business owner who actually needed what we were making. He looked at the page, scrolled down twice, squinted at the big title at the top, and asked five words I still remember: \"Wait—what does this do?\"",
          "That moment stung. Nobody likes seeing three weeks of hard work fail a simple question. Even worse, I knew he was right. I had spent weeks making an unclear idea look pretty, hoping good design would hide the fact that the message didn't make sense."
        ]
      },
      {
        heading: "The trap of making things look finished too early",
        paragraphs: [
          "Today's tools make it very easy to skip the hard thinking. In one afternoon, you can put together nice layouts, smooth animations, and smart-sounding words that look great from far away. That speed is helpful—until it tricks you into dressing up a weak idea.",
          "Early on at Fortex Forge, I noticed a habit in myself. Whenever something was hard to explain in two simple sentences, my first instinct was to add more stuff. Another box. Another slogan. Another feature list. Without meaning to, I was using design to cover up confusion.",
          "Good design can't fix a confusing message. It only makes the confusion look nicer."
        ],
        quote: "If someone needs a tour guide just to understand your front page, you don't have a design problem yet. You have a clarity problem."
      },
      {
        heading: "Starting over with a blank page",
        paragraphs: [
          "Right after that call ended, I closed the design app and opened a plain blank note. No colors. No logos. No fancy fonts. Just three simple questions: Who is this for? What problem is bothering them today? And how does their day get better after using this?",
          "It took me four hours just to write three honest sentences. Four hours for three lines. But the moment those three lines clicked, everything else became easy. Half of the sections we had built before didn't even need to be there anymore. The headline got shorter, clearer, and straight to the point.",
          "And when we went back to designing the page, the best creative ideas finally showed up—because now the design had a clear job to do."
        ]
      },
      {
        heading: "What I do before building anything now",
        paragraphs: [
          "Now, before I design a screen or write code, I make sure I can explain the idea in plain everyday English. If I can't say it simply out loud to a friend, I'm not ready to build it yet.",
          "Being clear doesn't kill creativity. It gives creativity something solid to stand on."
        ]
      }
    ],
    takeaway: "Before you worry about style, colors, or clever words, write down what you're building in two plain sentences anyone can understand. Everything else gets easier after that."
  },
  {
    slug: "building-in-the-age-of-ai",
    number: "02",
    category: "Technology",
    title: "Building real things in the age of AI",
    deck: "Getting past cool thirty-second demos and building tools people can actually trust at work.",
    hook: "The first AI tool we built could write a smooth sales reply in two seconds—and still completely miss what the customer actually cared about.",
    date: "November 2026",
    readTime: "5 min read",
    sections: [
      {
        paragraphs: [
          "The first time you watch AI finish a forty-minute job in two seconds, your head starts spinning with ideas. You start thinking everything is going to be easy from now on.",
          "Then you put what you built in front of a real business on a normal Tuesday afternoon.",
          "When we first started testing ideas for Wagora, our tool wrote sales replies that sounded polite, fast, and super confident. On paper, it looked amazing. In real life, it completely missed a small clue hidden in the customer's third sentence—the one thing the customer actually wanted help with. In a live sales chat, a smooth wrong answer is way worse than taking a minute to give the right one."
        ]
      },
      {
        heading: "Cool demos vs. real everyday work",
        paragraphs: [
          "Right now, it's easy to build what I call demo magic: apps made to get likes in a thirty-second video clip. You type one line, cool things happen on screen, and everybody claps.",
          "Real businesses don't live inside thirty-second videos. They deal with messy spreadsheets, half-written texts, picky buyers, and trust that took years to earn. One made-up promise or awkward reply from a tool can ruin a relationship with a good customer.",
          "That lesson changed how I look at AI. The AI model isn't the product. Knowing when and how to use it well—that's the product."
        ],
        quote: "When software can do the busy work in seconds, human common sense and good taste become worth way more."
      },
      {
        heading: "Where AI actually helps",
        paragraphs: [
          "When used the right way, AI is a huge help. It lets a small team test five ideas before lunch, sort through messy notes, and get past the fear of staring at an empty screen.",
          "While building Socialli and Wagora, the best breakthroughs never came from telling AI to \"just handle everything on its own.\" They came from looking closely at where a real person needs to stay in charge—and letting the software quietly take care of the boring steps around it.",
          "The goal isn't to replace your voice or your thinking. The goal is to give a few focused people the speed of a much bigger team without losing the human touch."
        ]
      },
      {
        heading: "Quiet tools win",
        paragraphs: [
          "The best tools are the ones you barely notice because they just work. Nobody stares at a hammer and talks about how smart the hammer is; they look at the house it helped build.",
          "As the hype around AI keeps getting louder, the builders who last won't be the ones throwing around the biggest tech words. They'll be the ones making calm, reliable tools that simply save people time and headaches."
        ]
      }
    ],
    takeaway: "Don't build tools just to show off what AI can say. Build helpful systems that people can count on when real work is on the line."
  },
  {
    slug: "distance-between-idea-and-product",
    number: "03",
    category: "Entrepreneurship",
    title: "The gap between an idea and a working product",
    deck: "What really happens in the messy middle where most good ideas quietly fade away.",
    hook: "An idea feels light and easy when you talk about it over coffee. You explain it in ninety seconds and feel halfway done. Then Monday morning shows up.",
    date: "October 2026",
    readTime: "6 min read",
    sections: [
      {
        paragraphs: [
          "An idea feels light and easy when you talk about it over coffee. You explain it in ninety seconds, watch the other person nod and smile, and walk away feeling like you're already halfway there.",
          "Then Monday morning shows up. And Tuesday. And week three.",
          "All of a sudden, that neat little idea splits into a hundred tiny, tiring problems: weird bugs at midnight, sign-up screens that confuse new users, wording that sounds stiff, and that quiet voice in the back of your head asking if anyone even cares enough to use this."
        ]
      },
      {
        heading: "Why good ideas stall in the middle",
        paragraphs: [
          "Over the past few years of building products and talking with other founders, I've seen plenty of smart ideas die. Most of them didn't fail because someone beat them to it, or because the idea was bad.",
          "They died in the gap between excitement and follow-through.",
          "Ideas run on excitement. Real products run on patience. In week one, energy carries you over every bump. By week four, the fun wears off and the real work starts. If you don't have a simple routine—shipping small updates, listening to real users, and cutting things that don't work without taking it personally—you get stuck."
        ],
        quote: "Ideas feel free until you try to build them. Real life is where an idea proves it's worth keeping."
      },
      {
        heading: "Learning to love the hard parts",
        paragraphs: [
          "Everything shifted for me the day I stopped treating problems as interruptions and realized they were the whole point of the work. Every time a user gets confused by something you built, they're giving you free advice that saves you months of guessing.",
          "Now, whenever we build something new, I look for the smallest useful version we can finish fast. I put it in front of someone and just watch. I don't listen only to polite compliments—I watch where they stop, where they look confused, and where they give up.",
          "Crossing that messy middle is what turns a random wish into something real."
        ]
      },
      {
        heading: "What it means to forge something",
        paragraphs: [
          "That's really why I call myself a Future Forger. A blacksmith doesn't just look at a piece of metal and wish it was a blade. You heat it up, hammer it, test it, cool it down, and keep shaping it until it doesn't bend under pressure.",
          "An idea is just the raw piece of metal. You cross the gap to a working product one honest step at a time."
        ]
      }
    ],
    takeaway: "Enjoy the spark of a new idea, but be ready to stick around for the slow, unglamorous steps that turn it into something people actually use."
  },
  {
    slug: "systems-create-consistency",
    number: "04",
    category: "Business",
    title: "Why I build systems before chasing growth",
    deck: "What building Fortex Forge taught me: hype fades fast, but simple habits keep you steady.",
    hook: "Everyone wants fast growth from day one. Almost nobody talks about what happens when big growth hits a house with a weak foundation.",
    date: "October 2026",
    readTime: "4 min read",
    sections: [
      {
        paragraphs: [
          "Early on, it's easy to confuse being busy with making progress. You have twenty tabs open, a full calendar, and late nights every week. It feels like you're winning—even if you're mostly running around putting out fires.",
          "I learned the hard way that working harder without a clear setup hits a wall fast. You can push one project across the line on pure energy. Maybe even two. By the third one, things start slipping: quality drops, messages get missed, and your best thinking gets buried under stress."
        ]
      },
      {
        heading: "Why hustle alone breaks down",
        paragraphs: [
          "At Fortex Forge, our best client work never happened during the weeks we worked the longest hours. It happened during the weeks when our steps were clear from start to finish.",
          "When you already know how you plan a project, share updates, review work, and hand things over, you don't waste brainpower figuring out what to do next every Monday. Good systems don't make creative work boring—they free up your mind so you can focus on doing great work."
        ],
        quote: "You don't rise to how big your goals are; you fall back on how solid your daily habits are."
      },
      {
        heading: "Simple setups that grow with you",
        paragraphs: [
          "A system doesn't have to be a giant rulebook nobody reads. Sometimes it's just writing a short plan before opening a design file, keeping your folders clean, or taking twenty minutes every Friday to look at what broke and how to fix it next week.",
          "Put small, steady habits in place while things are still quiet. That way, when real growth finally shows up at your door, you won't fall apart—you'll be ready for it."
        ]
      }
    ],
    takeaway: "Set up simple, repeatable ways of working early on. Staying steady is what turns one lucky win into real, lasting work."
  }
];

export function getJournalPost(slug: string): JournalPost | undefined {
  return JOURNAL_POSTS.find((post) => post.slug === slug);
}
