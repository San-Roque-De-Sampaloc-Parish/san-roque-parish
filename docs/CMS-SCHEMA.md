# CMS Content Model

## Document Types

| Type | Description | Slug | Ordered |
|------|------------|------|---------|
| `announcement` | Parish announcements and news | yes | by publishedAt |
| `event` | Parish events with dates and registration | yes | by startDate |
| `homily` | Recorded homilies with video links | yes | by date |
| `ministry` | Parish ministries and organizations | yes | by displayOrder |
| `clergy` | Priests and parish staff | no | by displayOrder |
| `sacrament` | Sacrament information and requirements | yes | by displayOrder |
| `faq` | Frequently asked questions (homepage) | no | by displayOrder |
| `parishSettings` | Global parish configuration (singleton) | no | n/a |
| `columbariumPage` | Columbarium page content (singleton) | no | n/a |

## Reusable Object Types

| Type | Fields | Used In |
|------|--------|---------|
| `blockContent` | Portable Text (headings, bold, italic, lists, links, images) | Body/description fields across all content types |
| `scheduleEntry` | label, time, note | Mass schedules, confession, office hours, sacrament schedules |
| `liveStream` | isActive, title, facebookUrl, description | `parishSettings` → Live Stream tab |
| `columbariumNicheOption` | Niche/memorial option card | `columbariumPage.nicheOptions` |
| `columbariumInfoRow` | Labelled info row (e.g. pricing) | `columbariumPage` |
| `columbariumInquiryStep` | Numbered inquiry step | `columbariumPage.inquirySteps` |
| `columbariumFaq` | Question + answer | `columbariumPage.faqs` |

## Studio Organization

```
Parish
├── Parish Settings (singleton editor)
├── Columbarium Page (singleton editor)
├── Clergy
├── Ministries
├── Sacraments
└── FAQs

Content
├── Announcements
├── Events
└── Homilies
```

## Singleton: parishSettings

- Fixed document ID: `parishSettings`
- Hidden from "new document" creation
- Fields grouped into tabs: General, Contact, Schedules, Live Stream, Social & Links, Other
- Query: `*[_id == "parishSettings"][0]`
- Live Stream fields are fetched separately with a 30s revalidate (ADR-012)

## Singleton: columbariumPage

- Fixed document ID: `columbariumPage`
- Tabs: Hero, Information, Niche Options, Pricing & Reservation, Inquiry, Visiting, Gallery, FAQs
- Feeds `/columbarium` and the homepage Columbarium teaser

## Announcement Categories

`general`, `liturgical`, `community`, `youth`, `outreach`

## Event Statuses

`upcoming`, `ongoing`, `completed`, `cancelled`
