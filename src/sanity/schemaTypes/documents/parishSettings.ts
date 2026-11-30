import {defineArrayMember, defineField, defineType} from 'sanity'
import {CogIcon} from '@sanity/icons'

export const parishSettings = defineType({
  name: 'parishSettings',
  title: 'Parish Settings',
  type: 'document',
  icon: CogIcon,
  groups: [
    {name: 'general', title: 'General', default: true},
    {name: 'contact', title: 'Contact'},
    {name: 'schedules', title: 'Schedules'},
    {name: 'livestream', title: 'Live Stream'},
    {name: 'social', title: 'Social & Links'},
    {name: 'other', title: 'Other'},
  ],
  fields: [
    // General
    defineField({
      name: 'parishName',
      title: 'Parish Name',
      type: 'string',
      group: 'general',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'shortDescription',
      title: 'Short Description',
      description:
        'A one- or two-sentence introduction shown on the homepage and About page. Keep it short and welcoming.',
      type: 'text',
      rows: 3,
      group: 'general',
    }),
    defineField({
      name: 'aboutStory',
      title: 'Our Story (About Page)',
      description:
        'The parish\'s history and mission, shown as the main text of the About page. A few short paragraphs work best.',
      type: 'blockContent',
      group: 'general',
    }),
    defineField({
      name: 'aboutImage',
      title: 'About Page Photo',
      description: 'Shown beside "Our Story" on the About page in an arched frame. Portrait photos of the church or a sacred image work best.',
      type: 'image',
      options: {hotspot: true},
      group: 'general',
      fields: [
        defineField({
          name: 'alt',
          type: 'string',
          title: 'Alt Text',
          description: 'Briefly describe the photo for screen readers and search engines.',
        }),
      ],
    }),

    defineField({
      name: 'prayerSectionImage',
      title: 'Homepage Prayer Section Photo',
      description: 'Background photo behind "Need Prayers?" on the homepage. A darkened tint keeps the text readable. Leave empty for a plain burgundy background.',
      type: 'image',
      options: {hotspot: true},
      group: 'general',
      fields: [
        defineField({
          name: 'alt',
          type: 'string',
          title: 'Alt Text',
          description: 'Briefly describe the photo for screen readers and search engines.',
        }),
      ],
    }),
    defineField({
      name: 'givingSectionImage',
      title: 'Homepage Giving Section Photo',
      description: 'Background photo behind "Support Our Parish" on the homepage. A darkened tint keeps the text readable. Leave empty for a plain background.',
      type: 'image',
      options: {hotspot: true},
      group: 'general',
      fields: [
        defineField({
          name: 'alt',
          type: 'string',
          title: 'Alt Text',
          description: 'Briefly describe the photo for screen readers and search engines.',
        }),
      ],
    }),

    // Contact
    defineField({
      name: 'address',
      title: 'Address',
      description: 'The parish\'s full mailing/street address, as it should appear publicly.',
      type: 'text',
      rows: 2,
      group: 'contact',
    }),
    defineField({
      name: 'phone',
      title: 'Phone',
      description: 'The main parish office phone number, shown in the footer and Contact page.',
      type: 'string',
      group: 'contact',
    }),
    defineField({
      name: 'email',
      title: 'Email',
      description: 'The main parish office email address. Used for display only — form submissions are configured separately by the developer.',
      type: 'string',
      group: 'contact',
      validation: (rule) => rule.email(),
    }),
    defineField({
      name: 'officeHours',
      title: 'Office Hours',
      description:
        'When the parish office is open to visitors/calls. One entry is usually enough (e.g. label "Office Hours", time "Mon–Fri, 8:00 AM – 5:00 PM"); add more rows only if hours differ by day.',
      type: 'array',
      of: [defineArrayMember({type: 'scheduleEntry'})],
      group: 'contact',
    }),

    // Schedules
    defineField({
      name: 'sundayMassSchedule',
      title: 'Sunday Mass Schedule',
      description:
        'Every recurring Sunday Mass time. Add one row per Mass time (e.g. 7:00 AM, 9:00 AM). Only use the Note field for details that apply every week — not for a single date like Easter.',
      type: 'array',
      of: [defineArrayMember({type: 'scheduleEntry'})],
      group: 'schedules',
    }),
    defineField({
      name: 'weekdayMassSchedule',
      title: 'Weekday Mass Schedule',
      description: 'Monday–Friday Masses only. Use Saturday Mass Schedule below for Saturday.',
      type: 'array',
      of: [defineArrayMember({type: 'scheduleEntry'})],
      group: 'schedules',
    }),
    defineField({
      name: 'saturdayMassSchedule',
      title: 'Saturday Mass Schedule',
      description: 'Recurring Saturday Masses, including Anticipated/Vigil Mass if applicable.',
      type: 'array',
      of: [defineArrayMember({type: 'scheduleEntry'})],
      group: 'schedules',
    }),
    defineField({
      name: 'confessionSchedule',
      title: 'Confession Schedule',
      description: 'When Confession/Reconciliation is regularly available.',
      type: 'array',
      of: [defineArrayMember({type: 'scheduleEntry'})],
      group: 'schedules',
    }),

    // Live Stream
    defineField({
      name: 'liveStream',
      title: 'Live Stream',
      description:
        'Workflow: start the Facebook Live broadcast, paste its public URL below, enable, and publish. When Mass ends, disable and publish — the website switches back to the offline message automatically.',
      type: 'liveStream',
      group: 'livestream',
    }),

    // Social & Links
    defineField({
      name: 'facebookUrl',
      title: 'Facebook URL',
      description: 'Link to the parish\'s official Facebook Page. Leave blank if none.',
      type: 'url',
      group: 'social',
      validation: (rule) => rule.uri({scheme: ['http', 'https']}),
    }),
    defineField({
      name: 'youtubeUrl',
      title: 'YouTube URL',
      description: 'Link to the parish\'s official YouTube channel, if one exists. Leave blank if none.',
      type: 'url',
      group: 'social',
      validation: (rule) => rule.uri({scheme: ['http', 'https']}),
    }),
    defineField({
      name: 'messengerUrl',
      title: 'Messenger URL',
      description: 'A Facebook Messenger link (e.g. m.me/yourpage) for quick contact, if desired. Leave blank if none.',
      type: 'url',
      group: 'social',
      validation: (rule) => rule.uri({scheme: ['http', 'https']}),
    }),
    defineField({
      name: 'googleMapsUrl',
      title: 'Google Maps URL',
      description: 'Link to the parish on Google Maps (used for "Get Directions")',
      type: 'url',
      group: 'social',
      validation: (rule) => rule.uri({scheme: ['http', 'https']}),
    }),
    defineField({
      name: 'googleMapsEmbedUrl',
      title: 'Google Maps Embed URL',
      description: 'Embed URL from Google Maps (Share → Embed a map → copy the src attribute)',
      type: 'url',
      group: 'social',
      validation: (rule) => rule.uri({scheme: ['https']}),
    }),

    // Other
    defineField({
      name: 'givingInfo',
      title: 'Giving Information',
      description:
        'How parishioners can give (e.g. envelope giving, bank transfer, GCash). Enter only methods and account details the parish has confirmed and approved for public posting — do not guess or add placeholder financial details.',
      type: 'blockContent',
      group: 'other',
    }),
    defineField({
      name: 'givingQrCodes',
      title: 'Giving QR Codes',
      description:
        'Official GCash, Maya or bank QR codes, shown on the Give page and the homepage. Upload only codes the parish has approved for public posting — anyone who scans them will send money to that account.',
      type: 'array',
      group: 'other',
      of: [
        defineArrayMember({
          type: 'object',
          name: 'givingQrCode',
          fields: [
            defineField({
              name: 'label',
              title: 'Label',
              description: 'e.g. "GCash", "Maya", "BPI".',
              type: 'string',
              validation: (rule) => rule.required(),
            }),
            defineField({
              name: 'image',
              title: 'QR Code Image',
              description: 'Upload the original QR image; it is shown uncropped.',
              type: 'image',
              validation: (rule) => rule.required(),
              fields: [
                defineField({
                  name: 'alt',
                  type: 'string',
                  title: 'Alt Text',
                  description: 'e.g. "GCash QR code for San Roque de Sampaloc Parish".',
                }),
              ],
            }),
            defineField({
              name: 'note',
              title: 'Account Name or Note',
              description: 'Optional, e.g. the account name shown when scanning, so donors can confirm it.',
              type: 'string',
            }),
          ],
          preview: {select: {title: 'label', subtitle: 'note', media: 'image'}},
        }),
      ],
    }),
    defineField({
      name: 'footerInfo',
      title: 'Footer Information',
      description: 'Short text shown in the site footer, e.g. a blessing or a one-line parish note.',
      type: 'blockContent',
      group: 'other',
    }),
  ],
  preview: {
    prepare() {
      return {title: 'Parish Settings'}
    },
  },
})
