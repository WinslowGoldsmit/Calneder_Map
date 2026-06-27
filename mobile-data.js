// BQ Mobile — Phone Day Curriculum Data
// Phase-locked, gate-checked, sequential tasks for phone-only days
// Each task has: full (20min), micro (5min), think (2min)
// Gates: conditions that must be met before task unlocks

const MOBILE_DATA = {

  meta: {
    phases: [
      { id: 1, name: "Foundation",  months: "1–3",   color: "#F59E0B" },
      { id: 2, name: "Building",    months: "4–9",   color: "#4ADE80" },
      { id: 3, name: "Scaling",     months: "10–18", color: "#60A5FA" },
      { id: 4, name: "Ownership",   months: "19–24", color: "#C084FC" }
    ]
  },

  // weekGoals: pulled from main curriculum — duplicated here for offline use
  weekGoals: {
    1:  { 1: "Set up tools, build 3 prompts, create first workflow, push to GitHub",
          2: "Expand to 10 prompts, build comparison table, AI critique, prompt library",
          3: "Build first public website (HTML/CSS), deploy to GitHub Pages",
          4: "Add JavaScript feature, write case study, before/after comparison" },
    2:  { 1: "Choose income path, research 3 options, set up knowledge base structure",
          2: "Expand knowledge base, migrate Month 1 docs, create Map of Content",
          3: "LinkedIn setup, featured post, engage in niche, /now page live",
          4: "Path commitment document, tools page, Month 2 review" },
    3:  { 1: "Master prompt chaining: 2-step → 3-step → 4-step with critique",
          2: "Write and publish 800-word case study with screenshots",
          3: "Research RAG, agents, MCP. Build simple agent workflow. 2026 AI Stack page",
          4: "3-month retrospective, update website, plan Month 4" },
    4:  { 1: "Learn APIs, make first calls, build weather page, deploy",
          2: "Integrate AI API, build summarizer, add error handling",
          3: "Share in communities, get feedback, research market problems",
          4: "Add third feature, write case study, update portfolio" },
    5:  { 1: "10 niche content posts, build email capture, social profile audit",
          2: "Email sequence 1-3, content repurposing system, first 10 subs",
          3: "Analyse what worked, double down, first genuine DM conversations",
          4: "Month review, audience insights, plan Month 6" },
    6:  { 1: "Write 10 detailed prompts, build prompt system, document patterns",
          2: "Research prompt tools, build prompt comparison page, test on real problems",
          3: "Publish prompt library v2, get first community feedback, refine based on response",
          4: "Month review, prompt library shipped, plan Month 7" },
    7:  { 1: "Repurpose Month 1-6 content into Twitter/LinkedIn threads",
          2: "Build content calendar, batch-create 2 weeks of posts",
          3: "Analyse engagement data, refine voice, double down on what worked",
          4: "Month review, content engine documented, plan Month 8" },
    8:  { 1: "Build offer ladder, write offer pages, research 5 competitors",
          2: "Send 10 outreach messages, build tracker, document responses",
          3: "Sales conversations, discovery call prep, proposal writing",
          4: "Month review, client system built, invoice template, work-with-me page" },
    9:  { 1: "Deliver client work excellently, get testimonial, write case study",
          2: "Revenue tracker, Indian freelancer tax research, pricing review",
          3: "5 more outreach, lead magnet v2, follow up old prospects",
          4: "9-month review, Year 1 Portfolio compiled, Phase 3 plan" },
    10: { 1: "Build digital product outline, research pricing, validate with audience",
          2: "Create product landing page, draft email sequence, set up payment",
          3: "Launch to email list, collect feedback, iterate",
          4: "Month review, product shipped, revenue from product" },
    11: { 1: "Consistent content publishing: 5 posts this week",
          2: "Guest post or collaboration outreach, cross-promote",
          3: "Email list growth sprint, referral system setup",
          4: "Month review, audience growth metrics, plan Month 12" },
    12: { 1: "6-month income review, set Year 2 income target",
          2: "Build passive income asset (template, guide, mini-course)",
          3: "Launch passive asset, promote to list, get first sales",
          4: "Year 1 full retrospective, compile portfolio, celebrate" },
    13: { 1: "Research automation tools, build one automated workflow",
          2: "Document automation, teach someone else to use it",
          3: "Identify 3 more automatable tasks, build one more",
          4: "Month review, automation library published" },
    14: { 1: "Start video/audio content — one short video or podcast episode",
          2: "Script, record, edit, publish. Document the process.",
          3: "Repurpose video into text post, email, short clips",
          4: "Month review, new content format shipped" },
    15: { 1: "Research community building — Slack, Discord, WhatsApp group",
          2: "Launch community (even 10 people), set rules, first discussion",
          3: "Moderate, add value daily, invite 5 more people",
          4: "Month review, community active, engagement documented" },
    16: { 1: "Build a mini-course outline — 5 modules, 3 lessons each",
          2: "Record Module 1, write workbook, set up Gumroad/Teachable",
          3: "Record Modules 2-3, promote to list, get pre-sales",
          4: "Month review, course progress, revenue from education" },
    17: { 1: "Agency model research — can you productise your services?",
          2: "Write SOPs for your top 3 services, make them delegatable",
          3: "Find one person to delegate a task to (free or paid)",
          4: "Month review, delegation system drafted" },
    18: { 1: "18-month mega review — all income, all projects, all lessons",
          2: "Update entire portfolio, testimonials page, case studies",
          3: "Plan Phase 4: what does ownership mean for you?",
          4: "Rest. Document gratitude. Milestone reached." },
    19: { 1: "Build recurring revenue asset — subscription, retainer, membership",
          2: "Systematise client onboarding fully — zero manual steps",
          3: "Identify one person to mentor or teach your system to",
          4: "Month review, recurring revenue progress" },
    20: { 1: "Document your full system — everything you do, how you do it",
          2: "Build a second income stream different from primary",
          3: "Research: what would make this business run without you?",
          4: "Month review, system documented" },
    21: { 1: "Teach publicly — write or video about your entire journey",
          2: "Launch a free resource that teaches your core skill",
          3: "Engage with 10 people starting the same journey you did",
          4: "Month review, teaching assets published" },
    22: { 1: "Evaluate: which income streams are worth keeping?",
          2: "Cut one thing that isn't working. Double one that is.",
          3: "Review pricing across all offerings. Increase by 20%.",
          4: "Month review, portfolio rationalised" },
    23: { 1: "Build your personal brand platform — one place for everything",
          2: "Create a signature framework — your unique way of doing the work",
          3: "Publish the framework publicly, teach it in one post",
          4: "Month review, framework published" },
    24: { 1: "24-month full retrospective — everything documented",
          2: "What comes next? Plan Year 3. Set 2-year income target.",
          3: "Write your story — from Month 1 to now. Publish it.",
          4: "Rest. You built something real." }
  },

  // Phone day tasks — per month, per week
  // gates: [] means always available. Gates check state properties.
  months: {

    // ═══ PHASE 1: FOUNDATION (1–3) ═══════════════════════════

    1: {
      phase: 1,
      weeks: {
        1: {
          tasks: [
            {
              title: "Read today's curriculum section",
              full:  "Open the main app → Curriculum → read Month 1 Week 1 fully. Write 3 things you will build this week in a notes app.",
              micro: "Open main app. Read today's task title. Write it in phone notes.",
              think: "What is one thing from the curriculum that excites you most right now?",
              gates: []
            },
            {
              title: "Plan your AI prompt workflow in plain English",
              full:  "Without a laptop, write out exactly what your 3-prompt workflow should do. Steps, inputs, outputs. Plain language, no code. This is your blueprint for tomorrow.",
              micro: "Write the name of one prompt you want to build tomorrow.",
              think: "What is one teaching problem AI could solve for you this week?",
              gates: []
            }
          ]
        },
        2: {
          tasks: [
            {
              title: "Draft your Show Block post for today",
              full:  "Write your LinkedIn/Twitter post in phone notes. Screenshot anything from yesterday's build. Draft caption. Make it specific — what exact thing did you build, what exact result did it give?",
              micro: "Write one sentence: what did you build yesterday?",
              think: "What would a colleague think if they saw your work so far?",
              gates: []
            },
            {
              title: "Research prompt techniques on your phone",
              full:  "Open Claude.ai or ChatGPT mobile. Ask: 'What are the best prompting techniques for lesson planning?' Read the answer. Write down 2 techniques you will add to your library tomorrow.",
              micro: "Ask the LLM one question about prompt improvement.",
              think: "What is one way you could make your prompts 30% better?",
              gates: []
            }
          ]
        },
        3: {
          tasks: [
            {
              title: "Draft the text for your website's About section",
              full:  "Write your About section in phone notes. Who are you? What are you building? Who is it for? Why are you building in public? 80–100 words. You will paste this into your site tomorrow.",
              micro: "Write one sentence: who is your website for?",
              think: "What do you want someone to feel when they first land on your site?",
              gates: []
            },
            {
              title: "Engage genuinely in your niche online",
              full:  "Open LinkedIn or Twitter. Find 3 posts from people doing AI, education, or your chosen path. Leave one thoughtful comment on each — not 'great post', something real and specific.",
              micro: "Leave one genuine comment on one post in your niche.",
              think: "What is one question you have that someone in your community could answer?",
              gates: []
            }
          ]
        },
        4: {
          tasks: [
            {
              title: "Write your Month 1 case study draft",
              full:  "In phone notes: Problem (what was hard before?) → Approach (what did you build?) → Results (time saved? quality improved?) → Lessons (what would you do differently?). 150 words. Paste into doc tomorrow.",
              micro: "Write one result from Month 1. One number or one change.",
              think: "What is one thing you built this month that actually made your teaching better?",
              gates: []
            }
          ]
        }
      }
    },

    2: {
      phase: 1,
      weeks: {
        1: {
          tasks: [
            {
              title: "Research your 3 income path options",
              full:  "Open browser. Search: 'AI consulting India 2026', 'prompt engineering freelance India', 'AI content creator income'. Read 2 articles. Note: realistic timeline, income range, what skills needed.",
              micro: "Search one income path. Read for 5 minutes. Write one fact.",
              think: "Which income path feels most honest for who you are right now?",
              gates: []
            },
            {
              title: "Write your knowledge base folder structure",
              full:  "In phone notes, design your knowledge base structure. What folders? What goes where? Suggested: /projects, /income-paths, /tools, /case-studies, /research. Write a one-line description of each folder's purpose.",
              micro: "Write 3 folder names for your knowledge base.",
              think: "What information do you most need to find quickly in 6 months?",
              gates: []
            }
          ]
        },
        2: {
          tasks: [
            {
              title: "Write your Map of Content structure",
              full:  "A Map of Content is one page that links to everything. Draft yours in notes: sections, what each links to, what the reader should feel after reading it. 100 words.",
              micro: "Write the title and 3 section headings for your Map of Content.",
              think: "If someone found your knowledge base in 1 year, what would make it useful?",
              gates: []
            }
          ]
        },
        3: {
          tasks: [
            {
              title: "Write and publish your LinkedIn featured post",
              full:  "In LinkedIn mobile app: write a 150-word post about Month 1. What you built, what you learned, what surprised you. Add your website link. Publish it now.",
              micro: "Draft 3 lines about Month 1 for LinkedIn. Save as draft.",
              think: "What is one thing from Month 1 that someone in your network would find genuinely interesting?",
              gates: []
            },
            {
              title: "Comment on 5 niche posts authentically",
              full:  "LinkedIn or Twitter: find people in AI, education, or your path. Comment on 5 posts. Each comment must add a perspective, share an experience, or ask a real question. No generic praise.",
              micro: "Comment thoughtfully on one post. Make it specific.",
              think: "What is one perspective you have that others in your niche might not?",
              gates: []
            }
          ]
        },
        4: {
          tasks: [
            {
              title: "Write your Path Commitment Document",
              full:  "In notes: Why did you choose your path? What will you build by Month 6? What does success look like in 12 months? What will you do when it gets hard? 150 words. This is your anchor document.",
              micro: "Finish this sentence: 'I chose this path because…'",
              think: "If you quit in Month 4, what would the reason be? How will you prevent it?",
              gates: []
            }
          ]
        }
      }
    },

    3: {
      phase: 1,
      weeks: {
        1: {
          tasks: [
            {
              title: "Design your 4-step prompt chain in plain language",
              full:  "Without a laptop: write out the full 4-step chain. Step 1: what input? What output? Step 2: same. Through Step 4. Include: what happens if Step 2 fails? Write the error fallback too. This is your blueprint.",
              micro: "Write Step 1 and Step 2 of your chain. Just the inputs and outputs.",
              think: "What topic could you run through this chain right now that would actually be useful for tomorrow's class?",
              gates: []
            }
          ]
        },
        2: {
          tasks: [
            {
              title: "Outline and draft your case study",
              full:  "In notes: write the structure — Problem, Approach, Build, Results, Lessons. Then fill in each section with 2–3 sentences. You have the content from this week's builds. Total: 200 words. Paste tomorrow.",
              micro: "Write the Problem section of your case study. 2 sentences.",
              think: "What is the most honest thing you could say about what went wrong this month?",
              gates: []
            }
          ]
        },
        3: {
          tasks: [
            {
              title: "Research AI agents and RAG on your phone",
              full:  "Ask Claude mobile: 'Explain AI agents and RAG to a non-programmer teacher in India in simple terms. Give 3 examples of how each could help a teacher.' Read the full response. Save key points in notes.",
              micro: "Ask the LLM: what is a RAG system? Read the answer.",
              think: "How could an AI agent help you do your teaching job? One specific scenario.",
              gates: []
            }
          ]
        },
        4: {
          tasks: [
            {
              title: "Write your 3-month retrospective",
              full:  "In notes: Month 1 — what you built. Month 2 — what you learned. Month 3 — what you shipped. Then: What surprised you? What was harder than expected? What will you do differently? 200 words.",
              micro: "Write one sentence about each of Months 1, 2, and 3.",
              think: "If you could go back to Day 1, what one thing would you do differently?",
              gates: []
            }
          ]
        }
      }
    },

    // ═══ PHASE 2: BUILDING (4–9) ══════════════════════════════

    4: {
      phase: 2,
      weeks: {
        1: {
          tasks: [
            {
              title: "Read API documentation on your phone",
              full:  "Open browser. Go to openweathermap.org/api or newsapi.org. Read the Getting Started section. Write in notes: base URL, what parameters you need, what the response looks like. This is your research before tomorrow's build.",
              micro: "Open one API documentation page. Find the base URL. Note it.",
              think: "What data would be most useful to display on your API project? Why?",
              gates: []
            }
          ]
        },
        2: {
          tasks: [
            {
              title: "Draft your API project post",
              full:  "Write the LinkedIn post you will publish when your API project goes live. Include: what it shows, who it's for, screenshot placeholder, one lesson you learned building it. 100 words.",
              micro: "Write the first line of the post you'll publish when your API project is live.",
              think: "What is the most interesting thing about the data your API project will show?",
              gates: []
            }
          ]
        },
        3: {
          tasks: [
            {
              title: "Engage with builder communities on phone",
              full:  "Find and join one online community: IndieHackers, dev.to, Twitter/X builders. Post one genuine question about what you're building. Or answer one question someone else asked that you know the answer to.",
              micro: "Find one online community in your niche. Read 5 posts.",
              think: "What one genuine question do you have about APIs that a community could answer?",
              gates: ["firstPostPublished"]
            },
            {
              title: "Draft your Show Block post for today",
              full:  "Write your post in notes. What did you build this week? What did it feel like to make your first API call? Be specific and honest. 100 words. Post it when you get signal.",
              micro: "Write one sentence about what you built this week.",
              think: "What would a fellow teacher think if they saw your API project?",
              gates: []
            }
          ]
        },
        4: {
          tasks: [
            {
              title: "Write your Month 4 case study outline",
              full:  "In notes: What was the Month 4 project? What worked? What didn't? First real API integration — what was hard, what was easier than expected? 150 words.",
              micro: "Write one thing that was hard about APIs and one thing that surprised you.",
              think: "What is one thing you can now do that you couldn't do 4 months ago?",
              gates: []
            }
          ]
        }
      }
    },

    5: {
      phase: 2,
      weeks: {
        1: {
          tasks: [
            {
              title: "Write 3 content post drafts",
              full:  "In notes: draft 3 separate posts for LinkedIn or Twitter. Each post must be about something you actually did or learned. No theory. Specific results, specific tools, specific lessons. 80 words each.",
              micro: "Draft one post. 50 words. About something real from this week.",
              think: "What is one thing you did this month that would genuinely help a fellow teacher?",
              gates: []
            }
          ]
        },
        2: {
          tasks: [
            {
              title: "Write your email welcome sequence — Email 1",
              full:  "In notes: write the first email your subscribers will receive. Who are you? Why should they care? What will they get? One clear call to action. 150 words. Warm and specific — not template-feeling.",
              micro: "Write the subject line and first 2 sentences of your welcome email.",
              think: "What would make someone glad they subscribed to your list?",
              gates: []
            }
          ]
        },
        3: {
          tasks: [
            {
              title: "Engage with your first subscribers",
              full:  "If you have any subscribers: email them personally. One short note. Ask one question: what problem are they trying to solve? This single action will tell you more than any analytics tool.",
              micro: "Write one question you would ask your first subscriber.",
              think: "What do you know about your audience that you didn't know 2 months ago?",
              gates: ["hasEmailSubscribers"]
            },
            {
              title: "Research your audience on phone",
              full:  "Open Reddit, Quora, or LinkedIn. Search for teachers using AI in India. What are they struggling with? What questions keep appearing? Write 3 recurring themes in notes.",
              micro: "Search 'teachers AI tools problems'. Read 3 results.",
              think: "What problem do your future subscribers have that you have already solved?",
              gates: []
            }
          ]
        },
        4: {
          tasks: [
            {
              title: "Write Month 5 retrospective",
              full:  "In notes: how many posts published? How many subscribers? What content performed best? What flopped? What will you do more of in Month 6? 150 words.",
              micro: "Write your subscriber count, your post count, and one lesson.",
              think: "What would double your subscriber count in the next month?",
              gates: []
            }
          ]
        }
      }
    },

    6: {
      phase: 2,
      weeks: {
        1: {
          tasks: [
            {
              title: "Write and refine 3 advanced prompts",
              full:  "Open Claude or ChatGPT mobile. Build 3 prompts for a real problem in your chosen path. Test each one. Refine until the output is genuinely good. Copy to notes.",
              micro: "Build and test one prompt on your phone. Save the best version.",
              think: "What is one prompt you use repeatedly that you've never written down properly?",
              gates: []
            }
          ]
        },
        2: {
          tasks: [
            {
              title: "Get feedback on your prompt library",
              full:  "Share your prompt library link with one person — a colleague, a Twitter follower, someone in your community. Ask them: which prompt is most useful to you? What's missing?",
              micro: "Send your prompt library link to one person and ask one question.",
              think: "Who is the one person who would get the most value from your prompt library?",
              gates: ["hasPromptLibrary"]
            }
          ]
        },
        3: {
          tasks: [
            {
              title: "Engage with community feedback",
              full:  "Check all comments and DMs on your recent posts. Reply to every single one. Ask a follow-up question in each reply. Take 20 minutes — every reply is a potential client or collaborator.",
              micro: "Reply to one comment or DM from the past week.",
              think: "What is one pattern you see in the questions people ask you?",
              gates: ["firstPostPublished"]
            }
          ]
        },
        4: {
          tasks: [
            {
              title: "Write Month 6 retrospective",
              full:  "In notes: prompt library status, community engagement numbers, what feedback you got, what you changed based on feedback, what surprised you this month. 150 words.",
              micro: "Write one sentence about what changed in your work this month.",
              think: "Who in your audience should you be talking to more?",
              gates: []
            }
          ]
        }
      }
    },

    7: {
      phase: 2,
      weeks: {
        1: {
          tasks: [
            {
              title: "Repurpose one old post into a new format",
              full:  "Take your best-performing post from Months 1–6. Rewrite it as: a Twitter thread, a LinkedIn post, and a short email. Three outputs from one idea. Write all three in notes.",
              micro: "Take one old post and rewrite the first paragraph in a new format.",
              think: "Which piece of your work has been most useful to the most people?",
              gates: ["firstPostPublished"]
            }
          ]
        },
        2: {
          tasks: [
            {
              title: "Build your content calendar for 2 weeks",
              full:  "In notes: map out 14 days of content. Topic, format, platform. Pull topics from your best posts, your community's questions, and your current month's build. No new ideas — just organise what you already know.",
              micro: "Write 3 content topics for next week based on what you already know.",
              think: "What is one topic you keep avoiding that your audience actually needs?",
              gates: []
            }
          ]
        },
        3: {
          tasks: [
            {
              title: "Analyse your content performance",
              full:  "Open LinkedIn or Twitter analytics on phone. Find your top 3 posts by reach or engagement. Write: what was the topic, what was the format, what time was it posted, why do you think it worked?",
              micro: "Open your analytics. Find your best post. Write why it worked.",
              think: "What do your top posts have in common that your weak posts don't?",
              gates: ["firstPostPublished"]
            }
          ]
        },
        4: {
          tasks: [
            {
              title: "Write Month 7 retrospective",
              full:  "In notes: content engine documented? How many posts this month? What's your best-performing format? What did you stop doing? What will you do more of in Month 8? 150 words.",
              micro: "Write your post count, best format, and one lesson from this month.",
              think: "Is your content attracting the right kind of people?",
              gates: []
            }
          ]
        }
      }
    },

    8: {
      phase: 2,
      weeks: {
        1: {
          tasks: [
            {
              title: "Research your 5 competitors and draft your offer",
              full:  "Search: people offering AI consulting or your service in India. Find 5. Note their prices, their packaging, what makes them different. Then write your differentiation in one sentence: 'Unlike X, I offer Y because Z.'",
              micro: "Find one competitor. Note their price and one thing they offer.",
              think: "What is one thing you can offer that is genuinely different from everyone else?",
              gates: []
            }
          ]
        },
        2: {
          tasks: [
            {
              title: "Send 3 personalised outreach messages",
              full:  "Open LinkedIn or Twitter DMs. Find 3 people who could use your service. Write personalised messages — reference something specific about them, offer something specific, no copy-paste. Send all 3.",
              micro: "Write one personalised DM. Send it.",
              think: "Who is the one person in your network who would most benefit from what you offer?",
              gates: ["hasAtLeastOneProject"]
            }
          ]
        },
        3: {
          tasks: [
            {
              title: "Prepare discovery call questions",
              full:  "In notes: write 10 questions for a discovery call. Questions about: their problem, what they've tried, what success looks like, budget, timeline, decision process. Do not sell. Just understand.",
              micro: "Write 3 questions you would ask a potential client on a call.",
              think: "What is the one thing a client could tell you that would make you say no to the project?",
              gates: []
            }
          ]
        },
        4: {
          tasks: [
            {
              title: "Write Month 8 retrospective",
              full:  "In notes: outreach numbers (sent, replies, conversations), any revenue earned, what you learned about selling, what you will do differently in Month 9. Honest. No hiding.",
              micro: "Write your outreach numbers and one honest lesson about selling.",
              think: "What is the biggest thing stopping someone from saying yes to your offer?",
              gates: []
            }
          ]
        }
      }
    },

    9: {
      phase: 2,
      weeks: {
        1: {
          tasks: [
            {
              title: "Write a client update message",
              full:  "If you have a client: write them a proactive update. What did you do since last contact? What's next? Any questions? Send it now from your phone. Proactive communication is your competitive advantage.",
              micro: "Write one update sentence to your client. Send it.",
              think: "What would make your client recommend you to someone else without being asked?",
              gates: ["hasAtLeastOneProject"]
            },
            {
              title: "Plan your referral ask",
              full:  "In notes: write the exact message you will send to ask for a referral after delivering work. Specific, not awkward, explains who you're looking for. Practise it. You will send this when the work is done.",
              micro: "Write one sentence asking for a referral. Make it feel natural.",
              think: "Who is the ideal person for your client to refer you to?",
              gates: []
            }
          ]
        },
        2: {
          tasks: [
            {
              title: "Research Indian freelancer tax basics",
              full:  "Search: 'freelancer income tax India 2026', 'GST for freelancers India threshold'. Read 2 articles. Write: do you need to register for GST? What records do you need to keep? What percentage should you save for tax?",
              micro: "Search 'freelancer tax India'. Read for 5 minutes. Write one fact.",
              think: "What would you do if you earned ₹50,000 in one month? Are you prepared?",
              gates: []
            }
          ]
        },
        3: {
          tasks: [
            {
              title: "Send 5 outreach messages and follow up old ones",
              full:  "Open DMs. Follow up with anyone who didn't reply from Month 8 (one polite nudge only). Then send 5 new outreach messages. Different angle — offer a free audit or free resource first.",
              micro: "Follow up with one old prospect. One polite, value-adding message.",
              think: "Why didn't the people who didn't reply respond? What would have made them?",
              gates: ["hasAtLeastOneProject"]
            }
          ]
        },
        4: {
          tasks: [
            {
              title: "Write your 9-month retrospective",
              full:  "In notes: income earned across 9 months. Projects shipped. Posts published. Subscribers. One thing you are proud of. One thing you wish you had done differently. What Phase 3 means for you. 200 words.",
              micro: "Write your total income, project count, and one thing you are proud of.",
              think: "Who are you now compared to who you were on Day 1?",
              gates: []
            }
          ]
        }
      }
    },

    // ═══ PHASE 3: SCALING (10–18) — condensed but sequential ══

    10: {
      phase: 3,
      weeks: {
        1: { tasks: [{ title: "Validate your digital product idea", full: "Open Claude mobile. Describe your product idea. Ask: 'What are 5 reasons someone would not buy this?' Write the answers. Then write how you would address each objection. This validation exercise saves months of wasted work.", micro: "Describe your product idea in 3 sentences. Ask the LLM: what could go wrong?", think: "Would you pay for this product if someone else built it? Why or why not?", gates: [] }] },
        2: { tasks: [{ title: "Draft your product email sequence", full: "In notes: write emails 1, 2, and 3 for your product launch. Email 1: the problem. Email 2: the solution (your product). Email 3: social proof + buy link. 80 words each.", micro: "Write the subject lines for your 3 launch emails.", think: "What one story from your journey would make someone trust that your product works?", gates: [] }] },
        3: { tasks: [{ title: "Draft your product launch post", full: "Write the LinkedIn post announcing your product. Problem → Solution → What's included → Price → Link → CTA. Make it specific. No fluff. 150 words.", micro: "Write one sentence: what problem does your product solve, exactly?", think: "What is the minimum your product needs to have for someone to buy it confidently?", gates: [] }] },
        4: { tasks: [{ title: "Write Month 10 retrospective", full: "In notes: product shipped? Revenue from product? What feedback did you get? What will you change in Month 11? 150 words.", micro: "Write your product revenue and one feedback you received.", think: "What would make your product 2x more valuable without 2x the work?", gates: [] }] }
      }
    },

    11: {
      phase: 3,
      weeks: {
        1: { tasks: [{ title: "Batch-write 5 posts in phone notes", full: "Write 5 posts right now. No editing, no second-guessing. Topics: one lesson from your product, one tool review, one audience question you answered, one mistake you made, one result you got. Publish when back on laptop.", micro: "Write one post topic and first 2 sentences. Save it.", think: "What is one thing your audience keeps asking that you could answer once and share many times?", gates: ["firstPostPublished"] }] },
        2: { tasks: [{ title: "Research one collaboration opportunity", full: "Find one person online who has an audience similar to yours. Not a competitor. Complementary. Write in notes: who they are, what you could offer them, what you'd ask for in return. Draft an outreach message.", micro: "Find one person you could collaborate with. Write their name and why.", think: "What could you create together that neither of you could create alone?", gates: ["firstPostPublished"] }] },
        3: { tasks: [{ title: "Engage with your email list", full: "Send a personal email to your list from your phone. One question. One topic. Short. Ask them: what is the one thing you are struggling with right now? Every reply is research gold.", micro: "Write the question you would send your list right now.", think: "What does your list think you are? Is that what you want to be?", gates: ["hasEmailSubscribers"] }] },
        4: { tasks: [{ title: "Write Month 11 retrospective", full: "Posts published, subscribers gained, one collaboration explored. What is growing? What is stalling? 150 words.", micro: "Write your subscriber count growth and one lesson.", think: "What would you need to do consistently for 90 days to double your audience?", gates: [] }] }
      }
    },

    12: {
      phase: 3,
      weeks: {
        1: { tasks: [{ title: "Write your 12-month income retrospective", full: "In notes: month by month, list your income. Even ₹0 months. Total them. Write: what was the turning point? What income stream worked? What completely failed? What will you do differently in Year 2?", micro: "Write your total income across 12 months. One number.", think: "If you could only keep one income stream, which would it be and why?", gates: [] }] },
        2: { tasks: [{ title: "Outline your passive income asset", full: "In notes: what is the asset? Template, guide, mini-course, tool? Who is it for exactly? What problem does it solve? What format? What price? How will you deliver it? One page of notes.", micro: "Write the title of your passive income asset and who it's for.", think: "What is something you do repeatedly that you could document once and sell forever?", gates: [] }] },
        3: { tasks: [{ title: "Draft your Year 1 portfolio story", full: "In notes: write a 200-word narrative of Year 1. What you started with, what you built, what you earned, who you helped, what you became. This is the story you will publish and share.", micro: "Write the first sentence of your Year 1 story.", think: "What is the most important thing that changed about you in 12 months?", gates: [] }] },
        4: { tasks: [{ title: "Plan Year 2 income targets", full: "In notes: what is your income target for Month 18? Month 24? Break it down by stream. What do you need to build? What do you need to stop? What is the single highest-leverage action in Month 13?", micro: "Write your Month 24 income target. Make it specific.", think: "What would have to be true in 12 months for you to be satisfied with Year 2?", gates: [] }] }
      }
    },

    13: { phase: 3, weeks: { 1: { tasks: [{ title: "Map automatable tasks in your workflow", full: "In notes: list every task you do repeatedly in your work. For each: is it automatable? Which tool could do it? Prioritise by time saved × frequency.", micro: "List 3 tasks you do repeatedly that take more than 10 minutes each.", think: "What would you do with 5 extra hours per week if automation gave them to you?", gates: [] }] }, 2: { tasks: [{ title: "Teach someone your top automation", full: "Write a 150-word guide on how to use your best automation. Simple enough that a non-technical colleague could follow it. You will publish this tomorrow.", micro: "Write step 1 and step 2 of your best automation in plain English.", think: "What is the one automation that has saved you the most time this year?", gates: [] }] }, 3: { tasks: [{ title: "Research one more automation tool", full: "Search: 'Zapier free tier India', 'Make.com alternatives free', 'n8n automation tutorial'. Read one article or watch one short video. Note: what can it do, what can't it do, is it worth your time?", micro: "Search one automation tool. Read for 5 minutes.", think: "Which part of your business would benefit most from automation right now?", gates: [] }] }, 4: { tasks: [{ title: "Write Month 13 retrospective", full: "Automations built, time saved per week, one thing you delegated to a tool. 100 words.", micro: "Write how many automations you have and one time saved.", think: "What would you build in the time automation gives you back?", gates: [] }] } } },

    14: { phase: 3, weeks: { 1: { tasks: [{ title: "Script your first video or podcast episode", full: "In notes: write the script for a 3-minute video or podcast. Hook (15 sec), main point (2 min), call to action (15 sec). One idea, specific, no rambling. You will record this tomorrow.", micro: "Write the hook for your first video: one sentence that makes someone keep watching.", think: "What is one thing you know that took you 6 months to learn but could be explained in 3 minutes?", gates: [] }] }, 2: { tasks: [{ title: "Repurpose video into text content", full: "If you published a video: write the key points as a LinkedIn post, a Twitter thread, and a 100-word email. Three pieces of content from one recording.", micro: "Write 3 key points from your video as bullet points.", think: "Which format — text, video, audio — does your audience engage with most? Why?", gates: [] }] }, 3: { tasks: [{ title: "Engage with video comments", full: "Reply to every comment on your video. Ask a follow-up question in each reply. Note: what questions come up most? This is your next episode topic.", micro: "Reply to one comment on your video. Ask them a question.", think: "What is the one question that came up in comments that you could make an entire episode about?", gates: [] }] }, 4: { tasks: [{ title: "Write Month 14 retrospective", full: "New content format added: yes/no. Engagement rate vs text posts. One lesson about video/audio. 100 words.", micro: "Write one thing you learned from creating video or audio content.", think: "Will you continue this format? What would make it sustainable?", gates: [] }] } } },

    15: { phase: 3, weeks: { 1: { tasks: [{ title: "Plan your community structure", full: "In notes: what platform (WhatsApp, Telegram, Discord)? What rules? What is the one thing members get? What is your weekly commitment to the community? Write this before you launch.", micro: "Write the name of your community and its one core benefit.", think: "What kind of community would you want to be a member of yourself?", gates: [] }] }, 2: { tasks: [{ title: "Welcome and engage new members", full: "In your community: welcome each new member personally. Ask them one question. Start one discussion thread. Take 15 minutes — early community culture is set by the founder.", micro: "Welcome one new community member by name.", think: "What one rule would make your community better than any other community in your niche?", gates: [] }] }, 3: { tasks: [{ title: "Add value to your community daily", full: "Post one genuinely useful thing in your community. Not a link dump — a real insight, a question worth discussing, or a resource you tested yourself. Communities die from low-quality posts.", micro: "Post one sentence in your community that starts a conversation.", think: "What would make your community the first place people go when they have a question in your niche?", gates: [] }] }, 4: { tasks: [{ title: "Write Month 15 retrospective", full: "Community member count, engagement rate, one win, one challenge. 100 words.", micro: "Write your community member count and one insight about what members need.", think: "Is your community adding to your business or taking time from it?", gates: [] }] } } },

    16: { phase: 3, weeks: { 1: { tasks: [{ title: "Write your mini-course outline", full: "In notes: 5 modules, 3 lessons each. Write the title and one sentence description for each lesson. What does the student know after each module that they didn't know before?", micro: "Write Module 1 title and its 3 lesson titles.", think: "What transformation does a student go through from lesson 1 to lesson 15?", gates: [] }] }, 2: { tasks: [{ title: "Draft workbook content for Module 1", full: "In notes: write the exercises and reflection questions for Module 1. Each lesson needs one action the student takes. Not theory — action.", micro: "Write one exercise for Lesson 1 of your course.", think: "What is the one thing a student must do (not know) to get real results from your course?", gates: [] }] }, 3: { tasks: [{ title: "Write your course sales email", full: "Draft the email announcing your course to your list. Problem → your journey → what's in the course → who it's for → price → link. 200 words. You will send this on launch day.", micro: "Write the subject line and first paragraph of your launch email.", think: "What testimonial or result would make someone click buy immediately?", gates: ["hasEmailSubscribers"] }] }, 4: { tasks: [{ title: "Write Month 16 retrospective", full: "Course modules recorded? Pre-sales? One lesson about creating educational content. 100 words.", micro: "Write how many modules are done and one thing that surprised you about creating a course.", think: "What would make your course 10x better than any other course on the same topic?", gates: [] }] } } },

    17: { phase: 3, weeks: { 1: { tasks: [{ title: "Write your top 3 service SOPs", full: "In notes: for each of your top 3 services, write the step-by-step process as if teaching someone else to do it. Numbered steps, specific, no assumptions. This is delegation prep.", micro: "Write step 1 through step 5 of your most common service.", think: "Which of your services could someone else do 80% as well as you with a good SOP?", gates: [] }] }, 2: { tasks: [{ title: "Write a delegation brief", full: "In notes: describe one task you want to delegate. What is the task? What does done look like? What are the quality standards? What can go wrong? This brief is what you hand to someone else.", micro: "Write the definition of done for one task you want to delegate.", think: "What is the highest-value task only you can do? Everything else is a delegation candidate.", gates: [] }] }, 3: { tasks: [{ title: "Research VA or collaborator options in India", full: "Search: 'virtual assistant India rates', 'freelance social media manager India', 'Upwork India tasks'. Read 10 minutes. Note: realistic rates for basic tasks, what platforms people use, what to test first.", micro: "Search 'virtual assistant India'. Read one result. Note one price.", think: "What would you do with 5 extra hours per week if someone else handled one task?", gates: [] }] }, 4: { tasks: [{ title: "Write Month 17 retrospective", full: "SOPs written? Any delegation happening? One insight about systemising your work. 100 words.", micro: "Write which tasks you have documented as SOPs so far.", think: "What is one thing you do manually right now that embarrasses you because it should be automated or delegated?", gates: [] }] } } },

    18: { phase: 3, weeks: { 1: { tasks: [{ title: "Write your 18-month mega retrospective", full: "In notes: income total across 18 months. Projects shipped. People helped. Biggest win. Biggest failure. What changed about you as a person. What Phase 4 means to you. 300 words. This is your milestone document.", micro: "Write your total income, project count, and one thing that changed about you.", think: "What would Month 1 you think of Month 18 you?", gates: [] }] }, 2: { tasks: [{ title: "Update your entire portfolio narrative", full: "In notes: write the updated 'about me' story. From Month 1 to now. What you can do, who you help, what you have shipped. This will go on your website and LinkedIn featured section.", micro: "Write one sentence that describes what you do now that would have been impossible to write on Day 1.", think: "What is the most impressive thing in your portfolio that you barely talk about?", gates: [] }] }, 3: { tasks: [{ title: "Plan Phase 4: what does ownership mean for you?", full: "In notes: Phase 4 is Months 19–24. What does 'ownership' mean for your specific situation? Income target. What you own (products, systems, audience). What you want to stop doing. What you want to start.", micro: "Write your Month 24 income target and one thing you want to own.", think: "What would you build if you knew you could not fail?", gates: [] }] }, 4: { tasks: [{ title: "Rest and document gratitude", full: "Write in notes: 5 things you are genuinely grateful for from the last 18 months. One person who helped you. One moment you almost quit but didn't. One thing you are proud of that no one else saw.", micro: "Write one moment from the last 18 months you are proud of.", think: "What would you tell someone starting Month 1 today?", gates: [] }] } } },

    // ═══ PHASE 4: OWNERSHIP (19–24) ══════════════════════════

    19: { phase: 4, weeks: { 1: { tasks: [{ title: "Design your recurring revenue model", full: "In notes: what could someone pay you monthly for? Retainer, membership, subscription content, ongoing consulting. What is the minimum viable version? What would you charge? Write the offer in 100 words.", micro: "Write one recurring revenue offer and its monthly price.", think: "What would you need to deliver every month to make a retainer feel like a bargain to the client?", gates: [] }] }, 2: { tasks: [{ title: "Map your client onboarding — zero manual steps", full: "In notes: from 'yes I want to work with you' to 'first deliverable delivered' — list every step. Now mark which ones are manual. Each manual step is a problem to solve.", micro: "List 5 steps in your client onboarding from payment to first delivery.", think: "What one manual step in your process causes the most stress or delay?", gates: [] }] }, 3: { tasks: [{ title: "Reach out to one person to mentor", full: "Find someone who is 6–9 months behind you in the same journey. DM them. Offer one specific piece of advice or one resource. No ask. Just give. Mentoring compounds your knowledge.", micro: "Write the message you would send to someone just starting Month 1.", think: "What do you know now that would have changed everything if you knew it on Day 1?", gates: [] }] }, 4: { tasks: [{ title: "Write Month 19 retrospective", full: "Recurring revenue: yes/no. Amount. One insight about building something that pays you without one-off selling. 100 words.", micro: "Write your current recurring revenue amount and one lesson.", think: "What would make your recurring revenue reliable enough to depend on?", gates: [] }] } } },

    20: { phase: 4, weeks: { 1: { tasks: [{ title: "Document your complete business system", full: "In notes: write how your business works. How do clients find you? How do you deliver? How do you get paid? How do you follow up? One page. This is your operations manual.", micro: "Write the 5 main steps of how your business works from discovery to payment.", think: "Could someone else run your business for one week with just your documentation?", gates: [] }] }, 2: { tasks: [{ title: "Research and outline a second income stream", full: "Your primary stream is working. What is the second? Template shop, course, consulting, content monetisation, affiliate. Research one option. Write: effort required, income potential, timeline, fit with your current audience.", micro: "Write the name of one potential second income stream and its monthly income potential.", think: "What do you already have — content, audience, skills — that a second income stream could leverage?", gates: [] }] }, 3: { tasks: [{ title: "Write 'what if I stepped away for 2 weeks?'", full: "In notes: if you took 2 weeks off tomorrow, what would break? What would keep running? What would clients not notice? This exercise shows you exactly where your business is and isn't systematised.", micro: "Write one thing that would break if you stepped away for 2 weeks.", think: "What is the single biggest dependency on you personally that you need to remove?", gates: [] }] }, 4: { tasks: [{ title: "Write Month 20 retrospective", full: "Second income stream started? Systems documented? One thing you stopped doing this month. 100 words.", micro: "Write one thing you stopped doing this month and why.", think: "What does ownership feel like compared to Month 1?", gates: [] }] } } },

    21: { phase: 4, weeks: { 1: { tasks: [{ title: "Write your complete journey story for publishing", full: "In notes: the full story. Month 1 to now. What you started with, what you tried, what failed, what worked, what you earned, who you became. 300 words. This is your most powerful piece of content.", micro: "Write the turning point of your journey — the month things started to change.", think: "What is the one sentence that captures your entire 21-month journey?", gates: [] }] }, 2: { tasks: [{ title: "Create a free resource that teaches your core skill", full: "In notes: outline a free guide, checklist, or template that teaches the most important thing you know. Who is it for? What do they know after using it? What format? You will build this tomorrow.", micro: "Write the title and 5 bullet points of a free resource you could create.", think: "What free resource would you have wanted most on Day 1 of your journey?", gates: [] }] }, 3: { tasks: [{ title: "Engage with 10 people starting the same journey", full: "Find 10 people online who are in their first 3 months of a similar path. Comment on their work. Send one encouraging DM. Share one resource. This is paying forward what others did for you.", micro: "Find one person just starting. Leave them one genuinely useful comment.", think: "What is the one thing you wish someone had told you when you were at Month 1?", gates: [] }] }, 4: { tasks: [{ title: "Write Month 21 retrospective", full: "Teaching assets published? Journey story published? One insight about what it means to teach others. 100 words.", micro: "Write one thing you taught someone this month.", think: "How does teaching others change how you understand your own work?", gates: [] }] } } },

    22: { phase: 4, weeks: { 1: { tasks: [{ title: "Audit all income streams — keep, cut, or grow?", full: "In notes: list every income stream. For each: revenue last 3 months, hours required, growth trajectory, enjoyment level. Score each 1–10. Cut anything below 5 on enjoyment and below 5 on revenue.", micro: "List all your income streams and rate each one out of 10 for enjoyment.", think: "Which income stream would you be sad to lose? That one gets more investment.", gates: [] }] }, 2: { tasks: [{ title: "Raise your prices by 20%", full: "Write your new price list in notes. Then write the message you will send existing clients announcing the increase. Professional, grateful, no over-explaining. 60 days notice. This is a business decision, not an apology.", micro: "Write your new price for your primary offering after a 20% increase.", think: "What would a 20% price increase do to your workload and income if 80% of clients stayed?", gates: [] }] }, 3: { tasks: [{ title: "Identify one thing to double down on", full: "Based on your audit: what one income stream or activity, if doubled, would most change your business? Write what doubling looks like. What resources does it need? What do you need to stop to fund it?", micro: "Write the one thing you will double down on and why.", think: "What has produced 80% of your results with 20% of your effort?", gates: [] }] }, 4: { tasks: [{ title: "Write Month 22 retrospective", full: "Income streams kept, cut, or grown. Price increase sent? One thing you said no to this month. 100 words.", micro: "Write one thing you said no to this month.", think: "Are you building a business or buying yourself a stressful job?", gates: [] }] } } },

    23: { phase: 4, weeks: { 1: { tasks: [{ title: "Design your personal brand platform", full: "In notes: where does everything live? Website, social, newsletter, community. What does each channel do? What is the one thing someone should think of when they hear your name? Write your personal brand statement: 'I help X do Y so they can Z.'", micro: "Write your personal brand statement: I help X do Y so they can Z.", think: "What do you want to be known for in 5 years?", gates: [] }] }, 2: { tasks: [{ title: "Write your signature framework", full: "In notes: what is your unique way of approaching the work? Name it. Draw it (even as text). Explain it in 5 steps. This is what makes you different from everyone else who does what you do.", micro: "Name your framework and write its 3 core principles.", think: "What do you do differently from everyone else in your space that actually gets results?", gates: [] }] }, 3: { tasks: [{ title: "Publish your framework publicly", full: "Write the LinkedIn post or article introducing your framework. What it is, why you built it, who it's for, what it does. 200 words. Include your 5 steps. Publish now.", micro: "Write the headline for your framework post.", think: "What would it mean for your business if your framework became what people associated with your name?", gates: ["firstPostPublished"] }] }, 4: { tasks: [{ title: "Write Month 23 retrospective", full: "Framework published? Platform consolidated? One insight about what personal brand means to you now vs Month 1. 100 words.", micro: "Write your framework name and one insight about building in public for 23 months.", think: "What has building in public given you that you could not have gotten any other way?", gates: [] }] } } },

    24: { phase: 4, weeks: { 1: { tasks: [{ title: "Write your 24-month comprehensive retrospective", full: "This is the most important document you will write. Total income. Total projects. Total posts. Total subscribers. Key turning points. What you failed at. Who you became. What you would do differently. What comes next. 500 words.", micro: "Write your total income across 24 months and your one proudest achievement.", think: "If you were writing the story of the last 24 months as a book, what would the title be?", gates: [] }] }, 2: { tasks: [{ title: "Plan Year 3 — set your 2-year income target", full: "In notes: what is your income target for Month 36? Month 48? What will you build? What will you stop? Who will you become? Write it with the same specificity you used in Month 1. You know what specificity does now.", micro: "Write your Month 36 income target and one thing you will build to reach it.", think: "What would you tell the Month 1 version of yourself that would most change what they do?", gates: [] }] }, 3: { tasks: [{ title: "Write and publish your full journey story", full: "This is the post. Your complete 24-month journey. Honest. Specific. Real numbers. Real failures. What you built. Who you became. Publish it everywhere. This is your most powerful piece of content and your most powerful proof of work.", micro: "Write the first paragraph of your 24-month journey story.", think: "Who needs to read your story right now? How do you reach them?", gates: ["firstPostPublished"] }] }, 4: { tasks: [{ title: "Rest. You built something real.", full: "Today is not a work day. Write in your notes: 5 moments from the last 24 months you are most proud of. One person who made a difference. One moment you nearly quit. One thing that changed everything. Save it. Read it when Month 25 gets hard.", micro: "Write one moment from the last 24 months you will never forget.", think: "What does it feel like to be someone who did not quit?", gates: [] }] } } }
  }
};
