/**
 * Insights articles. Plain data rendered by app/insights/[slug]/page.tsx.
 *
 * Text may contain inline links written as [label](/path); they are turned into
 * <Link>s when rendered. A block is a paragraph (string), a bulleted list or a
 * numbered list.
 */

export type InsightBlock = string | { list: string[] } | { steps: string[] };

export type InsightSection = { heading: string; blocks: InsightBlock[] };

export type InsightLink = { label: string; href: string };

export type Insight = {
  slug: string;
  title: string;
  /** Shorter title for the <title> tag (the layout adds "| Tekktopia"). */
  metaTitle: string;
  description: string;
  category: string;
  datePublished: string;
  keywords: string[];
  intro: string[];
  sections: InsightSection[];
  help: { text: string; links: InsightLink[] };
  /** Service slugs this article supports, used to link back from service pages. */
  services: string[];
};

const PUBLISHED = "2026-12-10";

const INSIGHTS: Insight[] = [
  // ── 1. IT support costs ────────────────────────────────────────────────────
  {
    slug: "it-support-cost-small-business-lagos",
    title: "How much does IT support cost a small business in Lagos?",
    metaTitle: "IT Support Costs for Small Businesses in Lagos",
    description:
      "What drives the cost of IT support in Lagos, how providers charge, and how to compare quotes fairly. A practical guide for small business owners.",
    category: "IT support",
    datePublished: PUBLISHED,
    keywords: [
      "IT support cost Lagos",
      "managed IT services price Nigeria",
      "IT support company Lagos",
      "small business IT support Nigeria",
      "outsourced IT Lagos",
    ],
    intro: [
      "Ask five IT providers in Lagos what support costs and you will get five different answers, most of them some version of “it depends”. That is not evasion. The price of IT support really does depend on a handful of things you can measure before you ask for a quote. This guide explains what those things are, how providers usually charge, and how to compare quotes fairly, so you can budget with your eyes open.",
      "We have deliberately not printed a price list. Naira prices move with exchange rates, fuel costs and the size of the job, and any figure quoted today would mislead someone reading this next year. What does not change is what drives the cost.",
    ],
    sections: [
      {
        heading: "The four ways IT support is usually charged",
        blocks: [
          {
            list: [
              "Pay as you go (break-fix). You call someone when something breaks and pay for the visit or the hours. It looks cheapest on paper and can suit a very small office with simple needs. The catch is that nobody looks after your systems between calls, so small problems grow, and you pay at the worst moment: when work has already stopped.",
              "Prepaid hours. You buy a bundle of hours up front, often at a lower hourly rate, and draw them down as you need help. Useful when your needs are occasional but predictable. Check whether unused hours expire.",
              "Monthly managed support, per user or per device. A fixed monthly fee covers the helpdesk, monitoring, patching and an agreed amount of on-site time. Most growing businesses buy support this way, because the cost is predictable and the provider is paid to prevent problems rather than to fix them.",
              "Projects. One-off work such as an office move, a new network, a Microsoft 365 migration or a server replacement is usually quoted separately, as a fixed price or an estimate.",
            ],
          },
          "Many businesses end up with a mix: a monthly agreement for day-to-day support, and separate quotes for projects.",
        ],
      },
      {
        heading: "What actually drives the price",
        blocks: [
          "Whatever the model, these are the factors a good provider will ask about before quoting. If someone quotes without asking, be cautious.",
          {
            list: [
              "Number of people and devices. More laptops, phones and printers mean more requests, more patching and more licences to manage. Per-user pricing is common because people, not machines, generate most requests.",
              "Number of sites. One office in Lekki is simpler than an office in Lekki, a warehouse in Ikeja and staff working from home in Ajah. Each site has its own network, power setup and internet line.",
              "Hours of cover. Support during office hours costs less than cover in the evenings, at weekends or around the clock. Be honest about when your business really needs help.",
              "Response targets. A first response within an hour costs more to deliver than “we will get to it tomorrow”. Ask what the target is and how it is measured.",
              "On-site visits. Remote support is fast and efficient. A physical visit can take an engineer out for half a day once Lagos traffic is factored in, so plans with more included visits cost more.",
              "The state of what you have now. If your network is undocumented, your laptops are unpatched and nobody knows the admin passwords, expect an onboarding fee to bring things to a stable starting point.",
              "Security and compliance needs. Businesses that handle payments, health records or large volumes of customer data need closer monitoring, stricter access control and better records, which takes more work.",
              "What is included. Some quotes include licences, backup storage and security tools. Others cover labour only. Two quotes that look far apart may be closer than they seem.",
            ],
          },
        ],
      },
      {
        heading: "Lagos realities that belong in your budget",
        blocks: [
          "Some costs are specific to running an office in Lagos. They belong in your IT budget even if they never appear on your support provider’s invoice.",
          {
            list: [
              "Power. Grid outages and generator changeovers damage equipment and corrupt files. A UPS for servers, network equipment and key computers, plus surge protection, is one of the cheapest ways to cut support calls.",
              "Internet. Fibre cuts and outages happen. A second connection from a different provider, even a 4G or 5G router as a fallback, keeps email, calls and card payments running.",
              "Exchange rates. Many software subscriptions, cloud services and security tools are priced in US dollars. When the naira moves, your monthly bill moves too, so review licences at least once a year.",
              "Traffic. Getting an engineer across Lagos at the wrong time of day can take hours. A provider who can fix most problems remotely is faster and cheaper for you.",
            ],
          },
        ],
      },
      {
        heading: "How to compare quotes fairly",
        blocks: [
          "Put the quotes side by side and ask each provider the same questions:",
          {
            steps: [
              "What exactly is covered, and what is billed as extra?",
              "What is the first-response target, and what happens when it is missed?",
              "How many on-site visits are included each month, and what does an extra visit cost?",
              "Are licences, backup and security tools included, or quoted separately?",
              "Is there an onboarding fee, and what does it pay for?",
              "What reports will we receive, and how often?",
              "How much notice is needed to end the contract, and how will you hand over passwords and documentation if we leave?",
            ],
          },
          "The last question matters more than it looks. Your admin passwords, network diagrams and licence records belong to your business. A provider who is reluctant to commit to a clean handover is a risk.",
        ],
      },
      {
        heading: "The real cost of cheap support",
        blocks: [
          "The lowest quote is not always the cheapest option. A day without email, a lost laptop with no backup or ransomware on an unpatched server will cost far more than the difference between two support plans. When you weigh a quote, think about what an hour of downtime costs your business in lost sales, idle staff and unhappy customers.",
          "A useful exercise: list the systems your business cannot work without, such as email, accounting, point of sale and customer records. Then ask each provider how they would keep those running and how quickly they could restore them after a failure. The answers will tell you more than the price.",
        ],
      },
      {
        heading: "How to keep your IT support bill down",
        blocks: [
          {
            list: [
              "Standardise laptops and phones where you can. Fewer models mean faster fixes.",
              "Use cloud services such as Microsoft 365 for email and files, so there is less equipment in the office to maintain.",
              "Protect power to key equipment with UPS units and surge protection.",
              "Train staff to spot phishing. Many expensive incidents start with a single click.",
              "Keep a simple record of who has which device and licence, and remove access promptly when people leave.",
              "Review your plan every year, and pay only for the users and licences you actually have.",
            ],
          },
        ],
      },
    ],
    help: {
      text:
        "Tekktopia provides managed IT support and helpdesk services for businesses in Lagos and across Nigeria. Our support includes a 24/7 helpdesk with a first-response target of under an hour, remote monitoring, patch management, asset records and on-site engineers in Lagos, with a monthly report so you can see exactly what you are paying for. We will look at your setup and give you a clear, itemised quote.",
      links: [
        { label: "Managed IT support and helpdesk", href: "/services/it-support" },
        { label: "IT support company in Lagos", href: "/it-support-company-lagos" },
      ],
    },
    services: ["it-support", "consultancy"],
  },

  // ── 2. Microsoft 365 checklist ─────────────────────────────────────────────
  {
    slug: "microsoft-365-setup-checklist-nigerian-smes",
    title: "Microsoft 365 setup checklist for Nigerian SMEs",
    metaTitle: "Microsoft 365 Setup Checklist for Nigerian SMEs",
    description:
      "A practical Microsoft 365 checklist for small and medium businesses in Nigeria: licences, domain records, MFA, admin accounts, shared mailboxes, Intune and backup.",
    category: "Microsoft 365",
    datePublished: PUBLISHED,
    keywords: [
      "Microsoft 365 setup Nigeria",
      "Microsoft 365 partner Nigeria",
      "Office 365 Nigeria",
      "Microsoft 365 checklist small business",
      "Intune Nigeria",
      "Microsoft 365 Lagos",
    ],
    intro: [
      "Microsoft 365 is the default choice for business email and documents in many Nigerian companies, and signing up takes minutes. Setting it up badly takes no longer: every member of staff an administrator, no multi-factor authentication, a former employee’s mailbox still active and nothing backed up. This checklist covers what a small or medium-sized business should get right, in the order we would do it.",
    ],
    sections: [
      {
        heading: "1. Choose the right licences",
        blocks: [
          "Microsoft’s business plans are designed for organisations of up to 300 users. In simple terms:",
          {
            list: [
              "Business Basic: email, Teams, and the web and mobile versions of Word, Excel and PowerPoint, with OneDrive storage. Suits staff who work mainly in a browser or on a phone.",
              "Business Standard: everything in Basic plus the desktop Office apps. Suits most office staff.",
              "Business Premium: everything in Standard plus the security features small businesses most need, including Intune for device management, Entra ID P1 for conditional access and Defender for Business. Suits anyone who handles finance, HR or sensitive customer data.",
            ],
          },
          "You do not need the same plan for everyone. A common pattern is Premium for directors, finance and HR, and Standard or Basic for everyone else. Check your licence count every quarter: paying for people who have left is one of the most common wastes we see. If your subscription is billed in US dollars, exchange-rate movements change your bill, which is another reason to review it regularly.",
        ],
      },
      {
        heading: "2. Set up your domain properly",
        blocks: [
          "Use your own domain, such as you@yourcompany.com.ng, rather than the onmicrosoft.com address Microsoft gives you. When you add the domain, Microsoft lists DNS records to add at your domain registrar. Add all of them, not only the MX record that makes mail arrive:",
          {
            list: [
              "MX, so incoming mail reaches Microsoft 365.",
              "SPF, a TXT record telling other mail servers that Microsoft may send email for your domain.",
              "DKIM, which signs your outgoing mail once you switch it on in the Microsoft Defender portal.",
              "DMARC, which tells receiving servers what to do with mail that fails those checks.",
            ],
          },
          "Without SPF, DKIM and DMARC your mail is more likely to land in spam, and criminals find it easier to send email that looks as if it came from you. Our guide to [email security for Nigerian businesses](/insights/email-security-phishing-spoofing-nigeria) explains these records in plain language.",
        ],
      },
      {
        heading: "3. Lock down sign-in with multi-factor authentication",
        blocks: [
          "Stolen passwords are the most common way into a Microsoft 365 account. Multi-factor authentication (MFA), where staff confirm each new sign-in on their phone, stops the large majority of these attacks.",
          {
            list: [
              "On Business Basic or Standard, turn on Security Defaults in Entra ID. It is free and requires MFA for everyone.",
              "On Business Premium, use Conditional Access policies instead. You can require MFA, block sign-ins from countries you never work from and allow sensitive data only on managed devices.",
              "Use the Microsoft Authenticator app rather than SMS codes where you can. SMS is better than nothing, but texts can be delayed or intercepted.",
              "Block legacy authentication, the older sign-in methods that cannot do MFA.",
            ],
          },
        ],
      },
      {
        heading: "4. Keep admin accounts separate and few",
        blocks: [
          "Only two or three people need global administrator rights. Give each of them a separate admin account that is not used for everyday email, protect it with MFA, and keep one emergency account with a long password stored securely offline. Everyone else should be a standard user.",
          "If your IT provider needs access, they should have their own named account rather than a shared password, so you can remove it cleanly if you ever part ways.",
        ],
      },
      {
        heading: "5. Use shared mailboxes for shared addresses",
        blocks: [
          "Addresses such as info@, sales@ and accounts@ should be shared mailboxes, not user accounts with a password the whole office knows. Shared mailboxes up to 50 GB do not need a licence, staff see them alongside their own mail, and you can see exactly who has access. When someone leaves, you remove their access instead of changing a password and telling everyone.",
          "When a member of staff leaves, convert their mailbox to a shared mailbox so their manager can keep the correspondence, then remove their licence.",
        ],
      },
      {
        heading: "6. Organise Teams and SharePoint before files pile up",
        blocks: [
          "Agree a simple structure early: one team per department or major project, with channels for topics. Files saved in a Teams channel live in SharePoint, so access follows team membership. Personal working files belong in OneDrive; shared files belong in Teams or SharePoint.",
          "Turn on OneDrive Known Folder Move so each person’s Desktop, Documents and Pictures folders save to the cloud automatically. If a laptop is stolen or dies after a power surge, the files are safe. Finally, decide whether staff may share files with people outside the company, and set the default sharing link to people in your organisation rather than anyone with the link.",
        ],
      },
      {
        heading: "7. Manage devices with Intune",
        blocks: [
          "With Business Premium, Intune lets you manage company laptops and phones from one place. The basics:",
          {
            list: [
              "Enrol company Windows laptops so they receive updates and settings automatically, with BitLocker disk encryption switched on.",
              "Require a PIN and encryption on any phone that opens company email.",
              "For personal phones, use app protection policies so company data in Outlook and Teams can be wiped without touching personal photos.",
              "Make sure you can wipe a lost or stolen device remotely.",
            ],
          },
        ],
      },
      {
        heading: "8. Back up Microsoft 365",
        blocks: [
          "Microsoft keeps the service running, but that is not the same as a backup of your data. Deleted items are kept for a limited time, and if an account is compromised or someone deletes a folder on purpose, the default retention may not save you. Put two things in place:",
          {
            list: [
              "Retention policies in Microsoft Purview, so important mail and documents cannot be permanently deleted before a set period.",
              "A separate Microsoft 365 backup service that copies mailboxes, OneDrive, SharePoint and Teams to independent storage, with restores you have actually tested.",
            ],
          },
        ],
      },
      {
        heading: "9. Turn on the protection you already pay for",
        blocks: [
          {
            list: [
              "Apply the Standard or Strict preset security policies in Microsoft Defender for anti-phishing, anti-spam and anti-malware.",
              "Check that audit logging is on, so you can investigate if something goes wrong.",
              "Set alerts for risky sign-ins and for new mailbox forwarding rules, a common sign of a compromised account.",
              "Block automatic forwarding of email to outside addresses unless there is a business reason for it.",
            ],
          },
        ],
      },
      {
        heading: "10. Plan the move and train your staff",
        blocks: [
          "If you are moving from Gmail, Google Workspace or email hosted with your web host, plan the switch for a quiet period, copy old mail, contacts and calendars across, and lower DNS TTL values a day or two ahead so the change takes effect quickly.",
          "Then spend an hour with your team: how to sign in with MFA, where to save files, how to use shared mailboxes and how to report a suspicious email. Most problems after a migration are about habits, not technology.",
        ],
      },
    ],
    help: {
      text:
        "Tekktopia is a Microsoft partner in Lagos. We license, set up, migrate and manage Microsoft 365 for Nigerian businesses, including Exchange email security, Teams and SharePoint, Intune device management and Entra ID sign-in policies. If your tenant was set up in a hurry, we can review it against this checklist and fix what is missing.",
      links: [
        { label: "Microsoft 365 services", href: "/services/m365" },
        { label: "Microsoft partner in Lagos, Nigeria", href: "/microsoft-partner-lagos-nigeria" },
      ],
    },
    services: ["m365", "it-support"],
  },

  // ── 3. Choosing a software development company ────────────────────────────
  {
    slug: "how-to-choose-software-development-company-lagos",
    title: "How to choose a software development company in Lagos",
    metaTitle: "How to Choose a Software Development Company in Lagos",
    description:
      "Questions to ask, red flags to watch for and contract terms that protect you when hiring a software development company in Lagos, Nigeria.",
    category: "Software development",
    datePublished: PUBLISHED,
    keywords: [
      "software development company Lagos",
      "software company in Nigeria",
      "hire app developers Lagos",
      "custom software development Nigeria",
      "web development company Lagos",
    ],
    intro: [
      "Commissioning custom software is a big decision. Get it right and you have a system that fits how your business works and grows with it. Get it wrong and you can lose months, money and, worst of all, control of a product your business depends on. Lagos has many capable developers and agencies. This guide sets out the questions to ask, the warning signs to watch for and the terms that protect you.",
    ],
    sections: [
      {
        heading: "Start with the problem, not the features",
        blocks: [
          "Before you speak to anyone, write one page describing the problem you want to solve, who will use the system and how you will know it is working. “Our landlord clients keep asking whether rent has been paid, and staff spend hours chasing tenants” tells a developer far more than a list of forty features.",
          "A good development company will ask about your business before it talks about technology. If the first conversation is all frameworks and no customers, take note.",
          "Decide, too, what you can live without in the first version. Building a smaller first release, using it for real and then improving it is almost always cheaper and faster than trying to build everything at once.",
        ],
      },
      {
        heading: "Questions to ask every company on your list",
        blocks: [
          {
            steps: [
              "Can you show us software you built that is in real use? Ask to see it working, not just screenshots, and ask which parts they were responsible for.",
              "Who will actually work on our project? Check whether the people in the meeting are the people who will build it, and whether any work is subcontracted.",
              "How will we see progress? Expect demos of working software every week or two, not a big reveal at the end.",
              "How do you test? Look for automated tests, code reviews and a separate staging environment where you can try changes before they go live.",
              "How do you handle changes in scope? Requirements will change. You want a clear, written way of agreeing changes and their cost.",
              "What happens after launch? Ask about bug fixes, security updates, response times and what support costs.",
              "How will the system cope with Nigerian conditions? Think patchy mobile data, a power cut in the middle of a transaction, local payment gateways such as Paystack or Flutterwave, and SMS or WhatsApp notifications.",
              "How will you protect personal data? Under the Nigeria Data Protection Act 2023, your business is responsible for the customer data the system holds. Ask about access control, encryption and where the data will be hosted.",
            ],
          },
        ],
      },
      {
        heading: "Make sure you own what you pay for",
        blocks: [
          "This is where businesses most often get caught out. Before you sign, make sure the contract and the setup leave you in control:",
          {
            list: [
              "Code ownership. The contract should say that the intellectual property in code written for you passes to your company on payment. Tools the developer already owned may stay theirs, but you should have a permanent right to use them in your system.",
              "Source code access. The code should live in a repository, for example on GitHub, owned by your company, with the developer invited in. Not the other way round.",
              "Accounts in your name. Domain names, hosting or cloud accounts, app store developer accounts, payment gateway accounts and email services should be registered to your business, with the developer given access.",
              "Documentation. Ask for a short technical document explaining how the system is built, deployed and backed up, so another team could take it over if they had to.",
              "Your data. You should be able to export your data at any time in a usable format.",
            ],
          },
          "If a developer resists any of these, ask why. There are sometimes reasonable answers, but “we always keep the code” is not one of them.",
        ],
      },
      {
        heading: "Fixed price or time and materials?",
        blocks: [
          "A fixed price gives certainty, but only works when the scope is well defined, and developers build a margin for risk into it. Time and materials, where you pay for the hours worked, is more flexible and often fairer for products that will keep evolving, but it needs trust and clear reporting.",
          "A sensible middle ground is a short paid discovery phase to pin down the scope, followed by fixed-price milestones or a monthly team cost. Whichever you choose, tie payments to delivered, working software rather than to dates on a calendar.",
        ],
      },
      {
        heading: "Red flags",
        blocks: [
          {
            list: [
              "A quote after a ten-minute call, with no questions about how your business works.",
              "A request for full payment up front.",
              "No written scope, or a scope so vague that anything could be argued in or out.",
              "Reluctance to show working software or explain what they built.",
              "Insisting on registering your domain or hosting in their own name.",
              "No mention of testing, security or support after launch.",
              "A promise that everything can be built in a few weeks for very little. Good software takes care.",
            ],
          },
        ],
      },
      {
        heading: "What this looks like in practice",
        blocks: [
          "When Tekktopia built a rent tracker and client portal for Almond & Gavel, a Lagos legal and property firm, the first conversations were about how the firm actually tracked rent, part payments and reminders, not about technology. The system now runs on the firm’s own server, so their client data stays with them. You can read the full [Almond & Gavel case study](/projects/almond-gavel-rent-tracker).",
        ],
      },
      {
        heading: "Making the decision",
        blocks: [
          "Shortlist two or three companies, give each the same one-page brief and compare how they respond, not only what they charge. The best partner is usually the one that asks the hardest questions about your business, explains trade-offs honestly and is clear about what you will own at the end.",
        ],
      },
    ],
    help: {
      text:
        "Tekktopia is a software development company in Lagos. We build custom web applications, client portals, APIs and mobile apps, with regular demos, automated testing and support after launch. We also build and run our own products, including Schoolivio, TopiaDesk and CribXpert, so we know what it takes to keep software working long after launch day.",
      links: [
        { label: "Software development services", href: "/services/software-development" },
        { label: "Software development company in Lagos", href: "/software-development-company-lagos" },
      ],
    },
    services: ["software-development", "mobile-web-development", "product-design"],
  },

  // ── 4. Email security ──────────────────────────────────────────────────────
  {
    slug: "email-security-phishing-spoofing-nigeria",
    title: "Email security for Nigerian businesses: stopping phishing and spoofing",
    metaTitle: "Email Security for Nigerian Businesses: Phishing and Spoofing",
    description:
      "SPF, DKIM and DMARC explained in plain language, plus MFA, filtering and staff habits that stop phishing and payment fraud in Nigerian businesses.",
    category: "Cybersecurity",
    datePublished: PUBLISHED,
    keywords: [
      "email security Nigeria",
      "phishing protection Lagos",
      "DMARC Nigeria",
      "business email compromise Nigeria",
      "cybersecurity company Lagos",
    ],
    intro: [
      "Email is still the easiest way into most businesses. A convincing message asks the accounts team to pay an invoice into a “new” bank account, or asks someone to sign in to a fake Microsoft page, and the damage is done before anyone notices. Business email compromise, where criminals impersonate a supplier, customer or director to redirect a payment, is a particular risk for Nigerian companies that move money by bank transfer.",
      "The good news is that a few technical settings and some simple staff habits stop most of it.",
    ],
    sections: [
      {
        heading: "Phishing and spoofing: what is the difference?",
        blocks: [
          "Phishing is any email designed to trick someone into clicking a link, opening an attachment, handing over a password or making a payment. Spoofing is when an email pretends to come from an address it did not come from, for example a message that appears to be from your managing director, at your own domain.",
          "Spoofing makes phishing far more convincing, and it is the part you can largely stop with three DNS records.",
        ],
      },
      {
        heading: "SPF, DKIM and DMARC in plain language",
        blocks: [
          "These three records live in your domain’s DNS settings, the same place your website and email records are managed. Together they let receiving mail servers check that an email claiming to be from your domain really is.",
          {
            list: [
              "SPF (Sender Policy Framework) is a published list of the services allowed to send email for your domain, such as Microsoft 365, Google Workspace, your website’s contact form or your newsletter tool. Mail from anywhere else fails the check.",
              "DKIM (DomainKeys Identified Mail) adds a digital signature to every email you send. The receiving server checks it against a public key in your DNS. If the message was altered, or did not come from an authorised system, the check fails.",
              "DMARC (Domain-based Message Authentication, Reporting and Conformance) ties the two together. It tells receiving servers what to do with mail that fails: deliver it anyway (p=none), send it to spam (p=quarantine) or refuse it (p=reject). It also sends you reports showing who is sending email using your domain.",
            ],
          },
          "Since 2024, Gmail and Yahoo have required bulk senders to have SPF, DKIM and DMARC in place, and Microsoft has introduced similar rules for Outlook.com. Even if you send only a few emails a day, these records improve the chance that your messages reach the inbox.",
        ],
      },
      {
        heading: "How to roll out DMARC without breaking your email",
        blocks: [
          {
            steps: [
              "List every service that sends email using your domain: your mailbox provider, accounting software that emails invoices, your website, your CRM or helpdesk, payroll and marketing tools.",
              "Make sure each one is included in your SPF record or signs its mail with DKIM for your domain. Keep to a single SPF record, and stay within its limit of ten DNS lookups.",
              "Publish a DMARC record at p=none with an address for reports, and read the reports for two to four weeks.",
              "Fix any genuine service that is failing.",
              "Move to p=quarantine, then to p=reject once you are confident. At p=reject, criminals can no longer send mail that passes as your exact domain.",
            ],
          },
          "DMARC does not stop lookalike domains, such as yourcompany-ng.com or a name with one letter swapped for a number. That is where filtering and staff awareness come in.",
        ],
      },
      {
        heading: "Turn on multi-factor authentication everywhere",
        blocks: [
          "If a criminal gets hold of a member of staff’s password, they can read their mail, learn who pays whom and send convincing requests from a real account. No DNS record will stop that. Multi-factor authentication (MFA) on every mailbox, using an authenticator app, is the single most effective protection, and it matters most for administrators and anyone in finance.",
          "Also set alerts for new inbox rules that forward or delete mail. Attackers often create them to hide their activity from the real owner of the account.",
        ],
      },
      {
        heading: "Use the filtering you already have",
        blocks: [
          "Microsoft 365 and Google Workspace both include anti-phishing and anti-malware protection, but the default settings are not always the strictest. In Microsoft 365, apply the preset security policies in Defender, turn on impersonation protection for directors and finance staff, and enable Safe Links and Safe Attachments where your licence includes them.",
          "Add a warning banner to email from outside the company, so staff can see at a glance when a message that claims to be from a colleague actually came from outside.",
        ],
      },
      {
        heading: "Train people, and make payment changes hard",
        blocks: [
          "Technology catches most attacks, but not all of them. Staff need to recognise the signs:",
          {
            list: [
              "Urgency or secrecy: “I need this paid in the next hour, don’t call me, I’m in a meeting.”",
              "A change of bank details for a supplier, especially one requested by email alone.",
              "A sign-in page reached from a link in an email, even one that looks exactly like Microsoft or Google.",
              "Unexpected attachments, invoices or shared documents, especially from people you rarely deal with.",
              "A sender name that is right but an email address that is slightly wrong.",
            ],
          },
          "Put one rule in writing and enforce it: any request to change bank details or make an unusual payment must be confirmed by phone, on a number you already have on file, never one taken from the email. That single process stops most business email compromise losses.",
          "Short, regular training works better than one long session. Simulated phishing emails show who needs more help, without blame. Make it easy to report a suspicious message, and thank people when they do.",
        ],
      },
      {
        heading: "A quick checklist",
        blocks: [
          {
            list: [
              "SPF, DKIM and DMARC published for every domain you own, including domains that never send email (give those a reject policy).",
              "DMARC moving towards p=reject.",
              "MFA on every account, starting with administrators and finance.",
              "Strict anti-phishing policies and a banner on external email.",
              "A written call-back rule for payments and bank detail changes.",
              "Regular, short staff training with phishing simulations.",
            ],
          },
        ],
      },
    ],
    help: {
      text:
        "Tekktopia helps Nigerian businesses secure their email. We configure SPF, DKIM and DMARC, harden Microsoft 365 and Defender settings, roll out MFA, and run phishing simulations and staff awareness training. If you are not sure whether your domain is protected, we can check it and tell you what to fix.",
      links: [
        { label: "Cybersecurity services", href: "/services/cybersecurity" },
        { label: "Cybersecurity company in Lagos", href: "/cybersecurity-company-lagos" },
      ],
    },
    services: ["cybersecurity", "m365"],
  },

  // ── 5. Backup and disaster recovery ────────────────────────────────────────
  {
    slug: "cloud-backup-disaster-recovery-lagos",
    title: "Cloud backup and disaster recovery for Lagos businesses",
    metaTitle: "Cloud Backup and Disaster Recovery for Lagos Businesses",
    description:
      "How to plan backup and disaster recovery that work in Lagos conditions: the 3-2-1 rule, recovery targets, power and internet realities, and testing restores.",
    category: "Cloud",
    datePublished: PUBLISHED,
    keywords: [
      "cloud backup Lagos",
      "disaster recovery Nigeria",
      "cloud services Lagos",
      "data backup Nigeria",
      "3-2-1 backup rule",
    ],
    intro: [
      "Every business says its data is important. Far fewer could say with confidence how long it would take to get working again if the office server died tonight, a laptop was stolen in traffic, or ransomware encrypted the shared drive. In Lagos, unstable power and internet outages add to the usual risks. This guide explains how to plan backup and recovery that work in local conditions.",
    ],
    sections: [
      {
        heading: "Backup and disaster recovery are not the same thing",
        blocks: [
          "A backup is a copy of your data. Disaster recovery is the plan and the tools that get your business running again after something goes wrong. You can have perfect backups and still be down for a week if nobody knows how to restore them, or if downloading two terabytes over the office internet line takes days. Plan for both.",
          "Two numbers help:",
          {
            list: [
              "Recovery point objective (RPO): how much data you can afford to lose, measured in time. If you back up once a night, you could lose up to a day’s work.",
              "Recovery time objective (RTO): how long you can afford to be without a system before the damage becomes serious.",
            ],
          },
          "Agree these for each important system. Your accounting system might need an RPO of an hour and an RTO of a day, while an archive of old project files could tolerate a week.",
        ],
      },
      {
        heading: "The 3-2-1 rule",
        blocks: [
          "The 3-2-1 rule is the simplest reliable backup strategy:",
          {
            list: [
              "3 copies of your data: the original and two backups.",
              "2 different types of storage, for example a backup device in the office and cloud storage.",
              "1 copy off site, so a fire, flood, burglary or power surge at the office cannot destroy everything at once.",
            ],
          },
          "Many organisations now add one more rule: at least one copy should be immutable or offline, meaning it cannot be changed or deleted for a set period, even by an administrator. Ransomware gangs deliberately hunt for and delete the backups they can reach. A copy they cannot touch is what lets you recover without paying.",
        ],
      },
      {
        heading: "Lagos realities to plan around",
        blocks: [
          {
            list: [
              "Power. Sudden outages and generator changeovers can corrupt files and damage disks mid-write. Put servers, storage and network equipment on a UPS that keeps them running long enough to shut down cleanly, and set up automatic shutdown.",
              "Internet. Uploading large backups needs bandwidth, and fibre cuts happen. Schedule big uploads overnight, use backup software that only sends what has changed, and consider a second connection from a different provider.",
              "Restore speed. Downloading a whole server from the cloud over a typical office connection can take a long time. A local copy lets you restore quickly, with the cloud copy as the safety net.",
              "Flooding. Parts of Lagos flood in the rainy season. Do not keep the server and its backup device on the floor of the same room.",
              "Theft. Laptops and phones go missing. If files live only on a laptop, they leave with it.",
            ],
          },
          "Where the cloud copy is stored matters too. The Nigeria Data Protection Act 2023 sets conditions for transferring personal data outside Nigeria. Major cloud providers run data centres in Africa and elsewhere, and there are data centres in Lagos itself. Know where your backups live and record it.",
        ],
      },
      {
        heading: "What to back up",
        blocks: [
          {
            list: [
              "Servers and shared drives in the office.",
              "Laptops and desktops. Better still, have staff save their work to OneDrive, SharePoint or Google Drive so it reaches the cloud automatically.",
              "Microsoft 365 or Google Workspace data: mail, OneDrive, SharePoint and Teams. These services are resilient, but their built-in retention is limited and will not always protect you from accidental deletion, a malicious insider or a compromised account. A separate backup does.",
              "Business systems such as accounting, payroll, point of sale or a custom database, including their configuration, not only the data.",
              "Websites and cloud servers. Check what your host actually backs up and how you would restore it.",
              "The things everyone forgets: domain registrar logins, DNS records, firewall settings, licence keys and admin passwords, kept securely in a password manager.",
            ],
          },
        ],
      },
      {
        heading: "Test your restores",
        blocks: [
          "A backup you have never restored is a hope, not a plan. Every quarter, restore a sample of files and a mailbox. At least once a year, restore a whole server or system to a test environment. Time how long it takes and write down every step.",
          "Make sure backup jobs are monitored and someone is alerted when one fails. Backups that fail silently for months, unnoticed until the day they are needed, are more common than anyone likes to admit.",
        ],
      },
      {
        heading: "Write a simple recovery plan",
        blocks: [
          "Your disaster recovery plan does not need to be long. One or two pages should cover:",
          {
            steps: [
              "Who is in charge during an incident, and how to reach them if email is down.",
              "Your most important systems, in the order they must be restored, with their RPO and RTO.",
              "Where the backups are and how to restore each system.",
              "How staff can keep working in the meantime, for example from home or another office, using cloud email and files.",
              "Who to call: your IT provider, internet providers, software suppliers and insurer.",
              "How you will tell customers if your services are affected.",
            ],
          },
          "Print a copy. If your systems are down, a plan saved only on the shared drive is no help to anyone.",
        ],
      },
    ],
    help: {
      text:
        "Tekktopia designs and manages cloud infrastructure, backup and disaster recovery for businesses in Lagos and across Nigeria. We set up automated backups that follow the 3-2-1 rule, Microsoft 365 backup and clean shutdown on power loss, agree recovery targets with you, and test restores so you know they work.",
      links: [
        { label: "Cloud computing services", href: "/services/cloud-computing" },
        { label: "Managed IT support", href: "/services/it-support" },
      ],
    },
    services: ["cloud-computing", "it-support"],
  },

  // ── 6. NDPA basics ─────────────────────────────────────────────────────────
  {
    slug: "ndpa-compliance-basics-nigerian-businesses",
    title: "NDPA compliance basics for Nigerian businesses: what it means for your IT",
    metaTitle: "NDPA Compliance Basics for Nigerian Businesses' IT",
    description:
      "The Nigeria Data Protection Act 2023 in plain language, and the practical IT steps that support compliance: data mapping, access control, encryption, backups and breach plans.",
    category: "Data protection",
    datePublished: PUBLISHED,
    keywords: [
      "NDPA compliance",
      "Nigeria Data Protection Act 2023",
      "NDPR compliance Nigeria",
      "data protection Nigeria IT",
      "cybersecurity company Nigeria",
    ],
    intro: [
      "The Nigeria Data Protection Act 2023 (NDPA) sets the rules for how organisations collect, use, store and share personal data about people in Nigeria. It also established the Nigeria Data Protection Commission (NDPC), which enforces it. If your business keeps customer records, staff files, CCTV footage, a mailing list or a database of patients, students or tenants, the Act applies to you.",
      "This article explains the basics in plain language and focuses on the IT steps that support compliance. It is general information, not legal advice. For your specific obligations, speak to a data protection lawyer or a licensed Data Protection Compliance Organisation.",
    ],
    sections: [
      {
        heading: "Who the Act applies to",
        blocks: [
          "The NDPA applies to data controllers, the organisations that decide why and how personal data is used, and to data processors, which handle it on a controller’s behalf, such as an IT provider, payroll bureau or cloud host. It covers processing in Nigeria, and processing of data about people in Nigeria by organisations based elsewhere.",
          "Personal data means any information that identifies a living person, from a name and phone number to a NIN, a photo or a location.",
          "The Act also recognises data controllers and processors “of major importance”, broadly those that process large volumes of personal data or data of particular value. They carry extra duties, including registering with the NDPC and appointing a data protection officer. The NDPC has issued guidance on who falls into this group, and it is worth checking where your business sits.",
        ],
      },
      {
        heading: "The principles in plain language",
        blocks: [
          "The Act sets out principles every organisation must follow. In everyday terms:",
          {
            list: [
              "Have a lawful reason for using the data, such as the person’s consent, a contract with them, a legal obligation or a legitimate interest that does not override their rights.",
              "Tell people what you collect, why, and who you share it with, in a privacy notice they can actually find.",
              "Collect only what you need for the purpose you stated.",
              "Keep it accurate and up to date.",
              "Do not keep it longer than necessary.",
              "Keep it secure against loss, theft and unauthorised access.",
              "Be able to show that you comply, with records, policies and evidence.",
            ],
          },
        ],
      },
      {
        heading: "People’s rights over their data",
        blocks: [
          "Individuals have rights under the Act, including the right to be told how their data is used, to get a copy of it, to have it corrected or deleted in certain circumstances, to object to some uses such as direct marketing, and to withdraw consent.",
          "Your systems need to make these rights practical. If a customer asked for a copy of everything you hold about them, could you find it across your email, CRM, spreadsheets, shared drives and backups?",
        ],
      },
      {
        heading: "Where IT comes in",
        blocks: [
          "Much of the NDPA is about policy and process, but many of its duties depend on how your systems are set up. These practical steps support compliance:",
          {
            list: [
              "Map your data. List the personal data you hold, where it lives (email, shared drives, cloud apps, paper), who can access it and who you share it with. You cannot protect what you have not found.",
              "Control access. Give staff access only to the data they need. Use individual accounts, never shared logins, and remove access as soon as someone leaves.",
              "Turn on multi-factor authentication for email, cloud apps and every system that holds personal data.",
              "Encrypt devices. Laptops and phones holding customer or staff data should have full-disk encryption, so a stolen device does not become a data breach.",
              "Patch and protect. Keep operating systems and software up to date, and use endpoint protection.",
              "Back up securely, and know where your backups are stored.",
              "Keep logs, so you can see who accessed what and investigate an incident.",
              "Set retention rules. Configure systems to delete or archive data you no longer need, instead of keeping everything for ever.",
              "Check your suppliers. Cloud services, payroll providers, IT support companies and marketing platforms that handle personal data for you are processors. Have a written agreement with each that covers security and confidentiality.",
            ],
          },
        ],
      },
      {
        heading: "Data breaches: have a plan before you need one",
        blocks: [
          "Where a personal data breach is likely to put people’s rights and freedoms at risk, the Act requires the data controller to notify the NDPC within 72 hours of becoming aware of it, and in some cases to tell the people affected as well.",
          "Seventy-two hours goes quickly. Decide in advance who investigates, who decides whether to notify, and who speaks to customers. Good logging and monitoring make it far easier to work out what happened and whose data was involved.",
        ],
      },
      {
        heading: "Sending data outside Nigeria",
        blocks: [
          "Many Nigerian businesses use cloud services hosted abroad. The NDPA allows personal data to be transferred outside Nigeria, but only under conditions, for example where the destination provides an adequate level of protection or another basis set out in the Act applies. Know which of your systems store data abroad, record why the transfer is lawful, and read your providers’ data protection terms.",
        ],
      },
      {
        heading: "Penalties",
        blocks: [
          "The NDPC can investigate complaints and impose sanctions. For data controllers and processors of major importance, the Act sets a maximum penalty of the higher of ₦10 million or 2% of annual gross revenue in the previous financial year. For others, it is the higher of ₦2 million or 2%. The damage to trust from a public breach can be greater still.",
        ],
      },
      {
        heading: "Where to start",
        blocks: [
          {
            steps: [
              "Map the personal data you hold and where it lives.",
              "Publish a clear privacy notice.",
              "Check whether you are a controller or processor of major importance that must register with the NDPC.",
              "Fix the technical basics: MFA, encryption, access control, patching and backups.",
              "Put written agreements in place with suppliers that handle personal data for you.",
              "Write a short breach response plan.",
              "Review all of it at least once a year.",
            ],
          },
        ],
      },
    ],
    help: {
      text:
        "Tekktopia helps Nigerian businesses put the technical controls behind data protection in place: data mapping, access control and MFA, device encryption with Intune, secure backup, logging, and gap assessments against the NDPA and NDPR. We work alongside your lawyer or compliance adviser, who advises on the legal side.",
      links: [
        { label: "Cybersecurity and compliance services", href: "/services/cybersecurity" },
        { label: "Microsoft 365 security and Intune", href: "/services/m365" },
      ],
    },
    services: ["cybersecurity", "m365", "data-analytics"],
  },
];

export default INSIGHTS;

export function getInsight(slug: string): Insight | undefined {
  return INSIGHTS.find(a => a.slug === slug);
}

/** Visible words in an article, including the closing "How Tekktopia can help" text. */
export function insightWordCount(a: Insight): number {
  const text: string[] = [a.title, ...a.intro, a.help.text];
  for (const s of a.sections) {
    text.push(s.heading);
    for (const b of s.blocks) {
      if (typeof b === "string") text.push(b);
      else if ("list" in b) text.push(...b.list);
      else text.push(...b.steps);
    }
  }
  return text
    .join(" ")
    .replace(/\[([^\]]+)\]\([^)]+\)/g, "$1")
    .split(/\s+/)
    .filter(Boolean).length;
}

export function insightReadingMinutes(a: Insight): number {
  return Math.max(1, Math.round(insightWordCount(a) / 220));
}

/** "10 December 2026" */
export function formatDate(iso: string): string {
  return new Date(`${iso}T12:00:00Z`).toLocaleDateString("en-GB", {
    day: "numeric", month: "long", year: "numeric", timeZone: "UTC",
  });
}

/** Articles related to a service page, by service slug. */
export function insightsForService(serviceSlug: string): Insight[] {
  return INSIGHTS.filter(a => a.services.includes(serviceSlug));
}
