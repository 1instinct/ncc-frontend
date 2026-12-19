import { Article } from "./types";

// Draft articles for the three audiences the conservancy speaks to: government agencies,
// residents and neighboring interests (businesses, landowners, other organizations).
// Facts carry their sources; check each against the latest agency documents before publishing.

const UPDATED = "2026-12-19";

const SOURCES = {
  epaSite: {
    label: "EPA: Newtown Creek Superfund site",
    url: "https://cumulis.epa.gov/supercpad/cursites/csitinfo.cfm?id=0206282"
  },
  epaOu2: {
    label: "EPA: Record of Decision on combined sewer overflow impacts (2021)",
    url: "https://www.epa.gov/newsreleases/epa-issues-record-decision-related-combined-sewer-overflow-impacts-newtown-creek"
  },
  depFactSheet: {
    label: "NYC DEP: Newtown Creek fact sheet",
    url: "https://www.nyc.gov/assets/dep/downloads/pdf/water/nyc-waterways/newtown-creek/newtown-creek-fact-sheet.pdf"
  },
  decTunnel: {
    label: "NYSDEC Environmental Notice Bulletin: CSO storage tunnel project",
    url: "https://dec.ny.gov/news/environmental-notice-bulletin/2025-02-05/seqr/brooklyn-and-queens-newtown-creek-combined-sewer-overflow-storage-tunnel-project"
  },
  depFeis: {
    label: "NYC DEP: CSO storage tunnel Final EIS executive summary",
    url: "https://www.nyc.gov/assets/dep/downloads/pdf/environmental-reviews/newtown-creek-cso-storage-tunnel-project/24dep053y_feis_0_executive-summary.pdf"
  },
  exxon: {
    label: "NY Senate: 2010 ExxonMobil settlement for Newtown Creek",
    url: "https://www.nysenate.gov/newsroom/press-releases/2010/martin-malave-dilan/senator-dilan-praises-exxonmobil-settlement"
  },
  cbsSpill: {
    label: "CBS New York: Greenpoint oil spill 45 years later",
    url: "https://www.cbsnews.com/newyork/news/greenpoint-oil-spill-45-years-later"
  }
};

export const articles: Article[] = [
  {
    slug: "introducing-the-conservancy",
    title: "Introducing the Newtown Creek Conservancy",
    eyebrow: "Announcement",
    summary:
      "A new not-for-profit, rooted on the water, sets out to help restore the creek and to connect the people and agencies who share it.",
    audiences: ["Agencies", "Residents", "Neighbors"],
    status: "draft",
    updated: UPDATED,
    editorNotes: [
      "Add the incorporation date and the director's name and short bio.",
      "Confirm whether the founder wants to be named and quoted."
    ],
    sections: [
      {
        heading: "Why now",
        blocks: [
          {
            kind: "p",
            text: "Newtown Creek is entering a decisive stretch. EPA's Superfund process is moving from study toward cleanup decisions, and New York City is planning a major storage tunnel to cut sewer overflows into the creek. Decisions made in the next few years will set the creek's condition for generations."
          },
          {
            kind: "p",
            text: "The Newtown Creek Conservancy was formed to make sure the people who live and work along the creek are informed, heard and involved while those decisions are made, and to do hands-on stewardship that no single agency is responsible for."
          }
        ]
      },
      {
        heading: "Who we are",
        blocks: [
          {
            kind: "p",
            text: "The conservancy was founded by [founder name], who lives aboard a vessel on the creek and has watched its moods through every season. Its Executive Director is [Executive Director name]. [Add one or two sentences on each.]"
          },
          {
            kind: "p",
            text: "Being on the water every day gives us a vantage point that complements the agencies' sampling programs: we see the sheen after a storm, the debris that collects at the bulkheads, and the herons and cormorants that keep coming back anyway."
          }
        ]
      },
      {
        heading: "What comes first",
        blocks: [
          {
            kind: "list",
            items: [
              "A public creek log of conditions observed from the water.",
              "Plain-language explainers on the cleanup and the tunnel project.",
              "Introductions to the agencies, community boards and organizations already working on the creek.",
              "A volunteer program, starting with shoreline cleanups and citizen observation."
            ]
          },
          {
            kind: "p",
            text: "Read our manifesto and draft charter, and get in touch if you'd like to help."
          }
        ]
      }
    ]
  },
  {
    slug: "superfund-cleanup-plain-language",
    title: "The Newtown Creek Superfund cleanup, in plain language",
    eyebrow: "Explainer",
    summary:
      "What the Superfund designation means, who is paying for the cleanup, what has been decided so far and where residents can weigh in.",
    audiences: ["Residents", "Neighbors"],
    status: "draft",
    updated: UPDATED,
    editorNotes: [
      "Check EPA's site page for the current status of each operable unit and any open comment period before publishing."
    ],
    sections: [
      {
        heading: "What Superfund means",
        blocks: [
          {
            kind: "p",
            text: "Superfund is the federal program for cleaning up the country's most contaminated sites. Newtown Creek was added to the National Priorities List in September 2010 because of a century of industrial pollution: petroleum, PCBs, metals and other contaminants settled into the creek bed."
          },
          {
            kind: "p",
            text: "Under Superfund, the companies and public entities that contributed to the pollution, called potentially responsible parties, pay for and carry out the investigation and cleanup, with EPA in charge of the decisions."
          }
        ]
      },
      {
        heading: "How the work is divided",
        blocks: [
          {
            kind: "p",
            text: "EPA splits large sites into parts called operable units, each with its own studies and decisions, recorded in a Record of Decision. For Newtown Creek, EPA decided in 2021 that no further action is needed on the volume of combined sewer overflows beyond the city's own control plan, with monitoring to confirm that holds. In January 2025, EPA selected an interim, early-action remedy for another part of the site. [Summarize what the early action covers once confirmed from the decision document.]"
          }
        ]
      },
      {
        heading: "How long it will take",
        blocks: [
          {
            kind: "p",
            text: "Cleanups of this size usually take many years from final decision to completion. Expect dredging or capping work, long-term monitoring and periodic reviews. Fishing and crabbing advisories remain in place, and contact with creek water and sediment should be avoided."
          }
        ]
      },
      {
        heading: "Where you can weigh in",
        blocks: [
          {
            kind: "list",
            items: [
              "Public comment periods on proposed plans, announced by EPA.",
              "The site's Community Advisory Group, which meets regularly with EPA.",
              "Your community board's environmental committee.",
              "Our quarterly creek forum, once launched."
            ]
          }
        ]
      },
      {
        heading: "Sources",
        blocks: [{ kind: "sources", items: [SOURCES.epaSite, SOURCES.epaOu2] }]
      }
    ]
  },
  {
    slug: "cso-storage-tunnel",
    title: "What the sewer overflow tunnel means for the creek",
    eyebrow: "Explainer",
    summary:
      "New York City plans a 3.26-mile tunnel to hold up to 50 million gallons of combined sewage during storms. Here is what it does, what it doesn't do, and why it matters.",
    audiences: ["Residents", "Neighbors", "Agencies"],
    status: "draft",
    updated: UPDATED,
    editorNotes: [
      "Confirm the project's current stage (Final EIS, land-use approvals, construction start) with DEP.",
      "DEP figures for overflow reduction vary between documents (roughly 61% to 70%); quote the latest."
    ],
    sections: [
      {
        heading: "The problem",
        blocks: [
          {
            kind: "p",
            text: "Much of New York City has combined sewers, which carry both household sewage and street runoff in one pipe. In heavy rain the pipes fill, and the overflow goes straight into waterways through outfalls. Newtown Creek receives some of the largest overflow volumes in the city."
          }
        ]
      },
      {
        heading: "The plan",
        blocks: [
          {
            kind: "p",
            text: "Under its Long Term Control Plan for the creek, approved by the state in 2018, the city's Department of Environmental Protection is advancing a storage tunnel about 3.26 miles long with room for roughly 50 million gallons. It would capture overflows at the creek's four largest outfalls and hold them until the Newtown Creek treatment plant in Greenpoint can process them after the storm."
          },
          {
            kind: "p",
            text: "DEP projects a substantial cut in annual overflow volume, on the order of two-thirds."
          }
        ]
      },
      {
        heading: "What it won't fix",
        blocks: [
          {
            kind: "list",
            items: [
              "Overflows at smaller outfalls, and the largest storms, will continue.",
              "Contamination already in the creek bed is a Superfund matter, not part of the tunnel.",
              "Construction will bring years of truck traffic, staging areas and noise to sites near the creek."
            ]
          }
        ]
      },
      {
        heading: "What we're asking",
        blocks: [
          {
            kind: "list",
            items: [
              "Public reporting of overflow events at each outfall, in near real time.",
              "Construction staging plans that protect residents and keep waterfront access open where possible.",
              "Green infrastructure alongside the tunnel, so less stormwater reaches the sewers in the first place."
            ]
          }
        ]
      },
      {
        heading: "Sources",
        blocks: [
          {
            kind: "sources",
            items: [SOURCES.depFactSheet, SOURCES.decTunnel, SOURCES.depFeis]
          }
        ]
      }
    ]
  },
  {
    slug: "letter-to-agencies",
    title: "An open letter to the agencies working on Newtown Creek",
    eyebrow: "Open letter",
    summary:
      "How the conservancy hopes to work with EPA, the state, the city and the community boards: as a steady, informed and constructive partner.",
    audiences: ["Agencies"],
    status: "draft",
    updated: UPDATED,
    editorNotes: [
      "Have the director sign it, and send a copy directly to each office with a request to meet."
    ],
    sections: [
      {
        heading: "To our partners in government",
        blocks: [
          {
            kind: "p",
            text: "To EPA Region 2, the New York State Department of Environmental Conservation, the New York City Department of Environmental Protection, NYC Parks, the community boards of Brooklyn and Queens that border the creek, and the elected officials who represent them:"
          },
          {
            kind: "p",
            text: "The Newtown Creek Conservancy is a new not-for-profit with a simple aim: to help the creek recover and to help the public understand and take part in that recovery. We are writing to introduce ourselves and to describe how we hope to work with you."
          }
        ]
      },
      {
        heading: "What we can offer",
        blocks: [
          {
            kind: "list",
            items: [
              "Eyes on the water: a dated, photographed log of conditions, including overflow events, sheens and debris, shared with your staff on request.",
              "Translation: plain-language summaries of your decisions and comment periods, so residents can participate meaningfully.",
              "Reach: a growing list of residents, businesses and volunteers who want to hear from you.",
              "Hands: volunteer stewardship work that complements your programs."
            ]
          }
        ]
      },
      {
        heading: "What we ask",
        blocks: [
          {
            kind: "list",
            items: [
              "A named point of contact in each office for creek matters.",
              "Early notice of comment periods, meetings and field work affecting the creek.",
              "Data published in open, machine-readable formats where possible.",
              "A seat at the table in community advisory processes."
            ]
          },
          {
            kind: "p",
            text: "We look forward to meeting. [Signature: Executive Director name, title, contact.]"
          }
        ]
      }
    ]
  },
  {
    slug: "good-neighbors-on-the-creek",
    title: "Good neighbors: industry, residents and a healthier creek",
    eyebrow: "Neighbors",
    summary:
      "The creek is still a working waterfront. Businesses on its banks have as much to gain from a healthier creek as anyone, and some simple steps make a real difference.",
    audiences: ["Neighbors"],
    status: "draft",
    updated: UPDATED,
    sections: [
      {
        heading: "A working waterfront",
        blocks: [
          {
            kind: "p",
            text: "Fuel terminals, waste transfer stations, recycling yards, warehouses, film studios and maritime businesses line Newtown Creek. They employ thousands of people and keep the city supplied. We see them as neighbors and partners, not adversaries."
          }
        ]
      },
      {
        heading: "Simple steps that help",
        blocks: [
          {
            kind: "list",
            items: [
              "Keep yards swept and loose material covered, so rain doesn't wash it into the creek.",
              "Check catch basins and stormwater controls after big storms.",
              "Install booms or netting where floatables collect at your bulkhead.",
              "Report spills promptly to the state spill hotline, and let us know so we can track recurring problems.",
              "Consider green roofs, planters or permeable surfaces that hold stormwater on site."
            ]
          }
        ]
      },
      {
        heading: "Working together",
        blocks: [
          {
            kind: "p",
            text: "We'd like to hear from creek-side businesses about access for cleanups and observation, about what makes stewardship practical on an industrial site, and about projects you'd like to see. Recognition for businesses that take part is part of our plan."
          }
        ]
      }
    ]
  },
  {
    slug: "creek-watch-volunteers",
    title: "Join the creek watch",
    eyebrow: "Get involved",
    summary:
      "Our first volunteer program: neighbors who walk, bike or paddle by the creek and log what they see, building a shared public record.",
    audiences: ["Residents"],
    status: "draft",
    updated: UPDATED,
    editorNotes: [
      "Link the observation form once it exists; until then, point to the contact email."
    ],
    sections: [
      {
        heading: "How it works",
        blocks: [
          {
            kind: "list",
            ordered: true,
            items: [
              "Pick a spot you pass regularly: a street end, a bridge or the Nature Walk.",
              "Each visit, note the date, time, weather and what you see: water color, sheen, odor, floating debris, wildlife, and whether outfalls are flowing.",
              "Take a photo from the same place each time.",
              "Send it to us. We add it to the public creek log and flag anything that needs an agency's attention."
            ]
          }
        ]
      },
      {
        heading: "Stay safe",
        blocks: [
          {
            kind: "callout",
            title: "Look, don't touch",
            text: "Observe from shore or a bridge. Do not touch creek water or sediment, and do not enter private property without permission."
          }
        ]
      },
      {
        heading: "Why it matters",
        blocks: [
          {
            kind: "p",
            text: "Agency sampling is thorough but infrequent. A steady record from many observers shows patterns no single survey can: how often overflows happen, where debris piles up, which birds return in spring. That record makes our comments to agencies stronger and gives everyone a clearer picture of progress."
          }
        ]
      }
    ]
  },
  {
    slug: "history-of-the-creek",
    title: "A short history of Newtown Creek",
    eyebrow: "History",
    summary:
      "From tidal marsh to one of the busiest industrial waterways in America, and the long road back.",
    audiences: ["Residents", "Neighbors", "Agencies"],
    status: "draft",
    updated: UPDATED,
    editorNotes: [
      "Add historic photos with credits (municipal archives and local historical societies have collections)."
    ],
    sections: [
      {
        heading: "Marsh and meadow",
        blocks: [
          {
            kind: "p",
            text: "Before industry, the creek wound through salt marsh and meadows at the edge of what became Brooklyn and Queens, a tidal arm of the East River that Lenape people knew long before Dutch and English settlers farmed its banks."
          }
        ]
      },
      {
        heading: "The industrial century",
        blocks: [
          {
            kind: "p",
            text: "By the late nineteenth century the creek was lined with oil refineries, chemical plants, fertilizer and glue works, and lumber and coal yards. Its banks were bulkheaded, its marshes filled, and its water carried away the waste of the city's growth."
          },
          {
            kind: "p",
            text: "Underground, petroleum from refineries and storage seeped into the soil beneath Greenpoint. The Coast Guard first identified the Greenpoint oil spill in 1978. Estimates of its size range from about 17 to 30 million gallons, among the largest in U.S. history."
          }
        ]
      },
      {
        heading: "The long road back",
        blocks: [
          {
            kind: "p",
            text: "Legal action by residents and environmental groups led to a 2010 state settlement with ExxonMobil of about $25 million, most of it for environmental projects in Greenpoint. The same year EPA listed the creek as a Superfund site. Today the cleanup, the sewer overflow program and a growing community of stewards are working, slowly, to bring the creek back."
          }
        ]
      },
      {
        heading: "Sources",
        blocks: [{ kind: "sources", items: [SOURCES.cbsSpill, SOURCES.exxon] }]
      }
    ]
  }
];

export const getArticle = (slug: string) =>
  articles.find((a) => a.slug === slug);
