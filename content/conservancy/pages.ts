import { Doc } from "./types";

const UPDATED = "2026-12-19";

export const manifesto: Doc = {
  slug: "manifesto",
  title: "Manifesto",
  eyebrow: "What we believe",
  summary:
    "Newtown Creek is not a lost cause. It is a working waterway, a neighborhood edge and a living estuary, and it deserves people who show up for it every day.",
  status: "draft",
  updated: UPDATED,
  sections: [
    {
      heading: "The creek is ours to care for",
      blocks: [
        {
          kind: "p",
          text: "For more than a century Newtown Creek carried the industry that built New York: refineries, rendering plants, copper works and fuel depots. It also carried their waste. Today it is a federal Superfund site, one of the most studied bodies of water in the country, and still a place where people live, work, paddle and fish."
        },
        {
          kind: "p",
          text: "We start from a simple position: the creek belongs to everyone who lives along it, and the work of restoring it should not happen only in meeting rooms and court filings. It should happen on the water, in plain language and in public."
        }
      ]
    },
    {
      heading: "What we stand for",
      blocks: [
        {
          kind: "list",
          ordered: true,
          items: [
            "Presence. We keep a steady presence on the creek itself, so that what we say is grounded in what we see.",
            "Plain language. Cleanup plans, permits and sampling data should be readable by any neighbor. We translate, summarize and publish.",
            "Cooperation over spectacle. Agencies, businesses and residents all have a stake. We bring them to the same table and keep the conversation going between meetings.",
            "Evidence first. We document what we observe with dates, photos and locations, and we say clearly what we know and what we don't.",
            "Restoration, not just remediation. Removing contamination is the floor. A creek with marsh edges, clean water and public access is the goal.",
            "Working waterfront. Industry and maritime work are part of the creek's future. We seek a creek that is both productive and healthy.",
            "Open books. Our finances, minutes and decisions are published."
          ]
        }
      ]
    },
    {
      heading: "What we will not do",
      blocks: [
        {
          kind: "list",
          items: [
            "Duplicate the work of groups already doing it well. Where someone is already leading, we support them.",
            "Endorse candidates or parties. We are nonpartisan.",
            "Overstate risks or promise outcomes we cannot deliver."
          ]
        }
      ]
    },
    {
      heading: "An invitation",
      blocks: [
        {
          kind: "p",
          text: "If you work for an agency with a role on the creek, live within walking distance of it, run a business on its banks, or simply care about it, we want to hear from you. The creek's recovery will take decades. It goes faster with more people paying attention."
        }
      ]
    }
  ]
};

export const charter: Doc = {
  slug: "charter",
  title: "Charter",
  eyebrow: "How we are organized",
  summary:
    "A working draft of the conservancy's purpose, governance and commitments. It is meant to sit alongside, not replace, the certificate of incorporation and bylaws.",
  status: "draft",
  updated: UPDATED,
  sections: [
    {
      heading: "Article I. Name and status",
      blocks: [
        {
          kind: "p",
          text: "The organization is the Newtown Creek Conservancy ([legal name as filed]), a not-for-profit corporation organized under the laws of the State of New York. [Note the incorporation date, and the status of any application for federal tax exemption under section 501(c)(3), once known.]"
        }
      ]
    },
    {
      heading: "Article II. Mission",
      blocks: [
        {
          kind: "p",
          text: "To protect, restore and celebrate Newtown Creek and its watershed by keeping a steady presence on the water, informing and connecting the public, agencies and neighboring interests, and supporting conservation and restoration projects along the creek."
        }
      ]
    },
    {
      heading: "Article III. Purposes",
      blocks: [
        {
          kind: "list",
          ordered: true,
          items: [
            "Monitor and document conditions on Newtown Creek and its tributaries, and share findings with the public and responsible agencies.",
            "Educate the public about the creek's ecology, history and cleanup, in accessible language and formats.",
            "Participate in public review processes for the Superfund cleanup, combined sewer overflow controls, permits and land-use actions affecting the creek.",
            "Organize volunteer stewardship, including shoreline cleanups and citizen observation.",
            "Plan and support habitat restoration and public access projects, in partnership with landowners and agencies.",
            "Collaborate with existing community, environmental and maritime organizations working on the creek."
          ]
        }
      ]
    },
    {
      heading: "Article IV. Area of focus",
      blocks: [
        {
          kind: "p",
          text: "Newtown Creek, including Dutch Kills, Maspeth Creek, Whale Creek, East Branch and English Kills, its shorelines and the neighborhoods of its watershed in Brooklyn and Queens."
        }
      ]
    },
    {
      heading: "Article V. Governance",
      blocks: [
        {
          kind: "list",
          items: [
            "Board of directors: [number] directors, serving [term]-year staggered terms, responsible for policy, finances and oversight.",
            "Executive Director: [Executive Director name], appointed by the board, responsible for day-to-day operations and public representation.",
            "Officers: a chair, secretary and treasurer elected by the board. [Confirm against the bylaws.]",
            "Advisory council: an informal group of scientists, maritime workers, neighbors and agency liaisons who advise without voting."
          ]
        }
      ]
    },
    {
      heading: "Article VI. Membership and participation",
      blocks: [
        {
          kind: "p",
          text: "Anyone who supports the mission may join as a member or volunteer. [Decide whether members are non-voting supporters or hold voting rights under the bylaws.] Members receive updates, may attend open meetings, and may propose projects to the board."
        }
      ]
    },
    {
      heading: "Article VII. Commitments",
      blocks: [
        {
          kind: "list",
          items: [
            "Nonpartisanship: the conservancy does not support or oppose candidates for public office.",
            "Conflicts of interest: directors and staff disclose financial interests in creek-side property, contracts or parties to the cleanup, and recuse themselves from related decisions.",
            "Transparency: the annual budget, financial statements and board minutes are published on this site.",
            "Data integrity: observations and samples are published with methods and limitations. Raw data is shared with agencies on request.",
            "Safety: on-water activities follow a written safety plan, and volunteers do not contact sediment or water without guidance."
          ]
        }
      ]
    },
    {
      heading: "Article VIII. Amendments",
      blocks: [
        {
          kind: "p",
          text: "This charter may be amended by a [two-thirds] vote of the board, with proposed changes published here at least [30] days before the vote."
        }
      ]
    }
  ]
};

export const conservation: Doc = {
  slug: "conservation",
  title: "Conservation plans",
  eyebrow: "What we propose to do",
  summary:
    "A phased plan that starts with watching and documenting the creek, builds a volunteer base, and grows into restoration and public access projects with partners.",
  status: "draft",
  updated: UPDATED,
  sections: [
    {
      heading: "Where things stand",
      blocks: [
        {
          kind: "p",
          text: "Newtown Creek was added to the Superfund National Priorities List in 2010. EPA oversees the investigation and cleanup, carried out by a group of potentially responsible parties, and has issued decisions on parts of the site, including a 2021 decision on combined sewer overflows and a 2025 interim early-action remedy. Separately, New York City's Department of Environmental Protection is advancing a combined sewer overflow storage tunnel under its Long Term Control Plan."
        },
        {
          kind: "p",
          text: "These programs will shape the creek for decades. Our plans are designed to complement them: to watch, explain and participate, and to take on the stewardship work that falls between agency mandates."
        }
      ]
    },
    {
      heading: "Phase 1: Watch and document (first 6 months)",
      blocks: [
        {
          kind: "list",
          items: [
            "Creek log: a dated record of conditions observed from the water, including sheens, odors, debris, wildlife and overflow events after rain, with photos and locations.",
            "Rain-event watch: note when outfalls discharge, compared against rainfall data, to build a public picture of overflow frequency.",
            "Public explainer library: plain-language summaries of the Superfund decisions, the tunnel project and current comment periods (see Articles).",
            "Relationships: introduce the conservancy to EPA Region 2, NYSDEC, NYC DEP, NYC Parks, Community Boards 1 (Brooklyn) and 2 and 5 (Queens), elected offices and existing creek organizations."
          ]
        }
      ]
    },
    {
      heading: "Phase 2: Steward and convene (6 to 18 months)",
      blocks: [
        {
          kind: "list",
          items: [
            "Shoreline cleanups at accessible sites, coordinated with landowners and Parks.",
            "Citizen observation program: trained volunteers using a shared protocol, with results published on this site.",
            "Quarterly creek forum: an open meeting where agencies, businesses and residents hear updates and ask questions in one room.",
            "Comment campaigns: help neighbors write informed comments during public review periods."
          ]
        }
      ]
    },
    {
      heading: "Phase 3: Restore and open up (18 months and beyond)",
      blocks: [
        {
          kind: "list",
          items: [
            "Habitat pilots such as floating wetlands, ribbed mussel or salt marsh plantings, sited with scientists and permitted by the responsible agencies, and coordinated with the cleanup schedule.",
            "Public access: support new and improved street-end and waterfront access points, and on-water education from the conservancy's vessel.",
            "Long-term monitoring partnership with a university or research group.",
            "A restoration vision for the creek after remediation, developed with the community."
          ]
        },
        {
          kind: "callout",
          title: "A note on safety",
          text: "Creek sediment and water carry contamination. No volunteer activity will involve contact with sediment or water without a written safety plan, protective equipment and, where needed, agency approval."
        }
      ]
    },
    {
      heading: "What we need",
      blocks: [
        {
          kind: "list",
          items: [
            "Volunteers for observation, cleanups and outreach.",
            "Advisors in environmental science, maritime operations, law and nonprofit finance.",
            "Seed funding for safety equipment, insurance, sampling supplies and this website.",
            "Partners with land, docks or programs along the creek."
          ]
        }
      ]
    }
  ]
};

export const crm: Doc = {
  slug: "crm",
  title: "Community systems",
  eyebrow: "CRM and outreach plans",
  summary:
    "How we will keep track of the people and organizations around the creek, so that every volunteer, neighbor and agency contact hears back from us, and nothing they tell us gets lost.",
  status: "draft",
  updated: UPDATED,
  sections: [
    {
      heading: "Why a CRM",
      blocks: [
        {
          kind: "p",
          text: "A conservancy runs on relationships: volunteers who show up, neighbors who report what they see, businesses on the banks, agency staff who change roles, and donors who need to hear what their support did. A constituent relationship management (CRM) system is the shared memory that keeps those relationships from depending on one person's inbox."
        }
      ]
    },
    {
      heading: "Who we track",
      blocks: [
        {
          kind: "list",
          items: [
            "Members and volunteers: contact details, interests, trainings completed, hours contributed.",
            "Neighbors and reporters: people who submit observations, with consent to follow up.",
            "Agencies and officials: offices, roles, open matters and the last time we spoke.",
            "Creek-side businesses and landowners: sites, contacts, access arrangements.",
            "Partner organizations: shared projects and points of contact.",
            "Donors and funders: gifts, grants, reporting deadlines.",
            "Press: reporters who cover the creek."
          ]
        }
      ]
    },
    {
      heading: "What it connects to",
      blocks: [
        {
          kind: "list",
          items: [
            "This website: newsletter signup, volunteer interest and observation reports feed straight into the CRM.",
            "Creek log: observations link to the person who reported them and the location on the creek.",
            "Email: newsletters and comment-period alerts segmented by audience (agencies, residents, neighbors).",
            "Events: RSVPs and attendance for cleanups and creek forums.",
            "Donations: gifts recorded against the donor's record, with acknowledgment letters."
          ]
        }
      ]
    },
    {
      heading: "Proposed rollout",
      blocks: [
        {
          kind: "list",
          ordered: true,
          items: [
            "Now: a newsletter signup and a single contact address on this site, with contacts kept in one shared list.",
            "Within 3 months: choose a CRM. Options include a nonprofit plan on a hosted CRM, an open-source tool such as CiviCRM, or extending the platform this site is built on, which already supports user accounts, a chat widget and visitor analytics behind feature flags.",
            "Within 6 months: volunteer signup and observation report forms on this site, saved to the CRM.",
            "Within 12 months: a public map of observations and a members' area for volunteers to log hours and trainings."
          ]
        }
      ]
    },
    {
      heading: "Privacy commitments",
      blocks: [
        {
          kind: "list",
          items: [
            "We collect only what we need to stay in touch and do the work.",
            "We never sell or share contact lists.",
            "Observation reports are published without personal details unless the reporter asks to be credited.",
            "Anyone can ask to see, correct or delete their record."
          ]
        }
      ]
    }
  ]
};

export const pages = { manifesto, charter, conservation, crm };
