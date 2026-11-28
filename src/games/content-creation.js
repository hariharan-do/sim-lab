export default {
  instructions:
    'Review each post and click the specific post that violates copyright, spreads misinformation, or ignores consent.',
  cases: [
    {
      title: 'Using someone else’s image',
      prompt: 'Which post uses another creator’s work without permission?',
      isCode: false,
      lines: [
        {
          id: 'copyright-image',
          // source: U.S. Copyright Office, "Copyright Basics", https://www.copyright.gov/circs/circ01.pdf
          text: 'Post: I downloaded an artist’s illustration and uploaded it as my own without asking.',
          isProblem: true,
          reason: 'Using another creator’s image without permission can infringe their copyright.',
        },
        {
          id: 'own-photo',
          // source: U.S. Copyright Office, "Copyright Basics", https://www.copyright.gov/circs/circ01.pdf
          text: 'Post: I took this original landscape photo myself and am sharing my own work.',
          isProblem: false,
          safeNote: 'This post says the creator is sharing their own original photo.',
        },
      ],
    },
    {
      title: 'Adding music to a video',
      prompt: 'Which post uses music without permission?',
      isCode: false,
      lines: [
        {
          id: 'copyright-music',
          // source: U.S. Copyright Office, "Copyright Basics", https://www.copyright.gov/circs/circ01.pdf
          text: 'Post: I added a commercial song to my video without a licence or permission.',
          isProblem: true,
          reason: 'Music is protected creative work; using it without permission or a valid licence can infringe copyright.',
        },
        {
          id: 'licensed-music',
          // source: U.S. Copyright Office, "Copyright Basics", https://www.copyright.gov/circs/circ01.pdf
          text: 'Post: The music in my video is from a track whose licence allows this use.',
          isProblem: false,
          safeNote: 'The post says the track’s licence permits this use.',
        },
      ],
    },
    {
      title: 'Checking a dramatic claim',
      prompt: 'Which post presents a false claim as fact?',
      isCode: false,
      lines: [
        {
          id: 'misinformation-claim',
          // source: NASA, "Earth's Moon", https://science.nasa.gov/moon/
          text: 'Post: NASA confirms the Moon is larger than Earth.',
          isProblem: true,
          reason: 'The claim is false: the Moon is much smaller than Earth.',
        },
        {
          id: 'space-question',
          // source: NASA, "Earth's Moon", https://science.nasa.gov/moon/
          text: 'Post: What new facts about the Moon have you learned this week?',
          isProblem: false,
          safeNote: 'This is a question, not a factual claim presented as news.',
        },
      ],
    },
    {
      title: 'A statistic without evidence',
      prompt: 'Which post shares a made-up statistic as if it were verified?',
      isCode: false,
      lines: [
        {
          id: 'misinformation-stat',
          // source: UNESCO, "Journalism, 'Fake News' & Disinformation" (2018), https://unesdoc.unesco.org/ark:/48223/pf0000265552
          text: 'Post: A survey proves 97% of students learn twice as fast with blue screens. No survey or source is linked.',
          isProblem: true,
          reason: 'This fictional statistic is presented as proven without a source or evidence.',
        },
        {
          id: 'opinion-post',
          // source: UNESCO, "Journalism, 'Fake News' & Disinformation" (2018), https://unesdoc.unesco.org/ark:/48223/pf0000265552
          text: 'Post: I find blue backgrounds easier to read, but that is just my preference.',
          isProblem: false,
          safeNote: 'The writer clearly labels this as a personal preference, not a statistic.',
        },
      ],
    },
    {
      title: 'Posting a person’s photo',
      prompt: 'Which post shares someone’s image without asking them?',
      isCode: false,
      lines: [
        {
          id: 'consent-photo',
          // source: eSafety Commissioner, "Consent and sharing images", https://www.esafety.gov.au/young-people/consent-and-sharing-images
          text: 'Post: I uploaded my friend’s party photo even though I did not ask if they were okay with it.',
          isProblem: true,
          reason: 'Sharing an identifiable person’s photo without checking with them ignores their consent.',
        },
        {
          id: 'consent-asked',
          // source: eSafety Commissioner, "Consent and sharing images", https://www.esafety.gov.au/young-people/consent-and-sharing-images
          text: 'Post: I checked with my friend first, and they said I could share this photo.',
          isProblem: false,
          safeNote: 'The post says permission was checked before sharing.',
        },
      ],
    },
    {
      title: 'Sharing a group picture',
      prompt: 'Which post shares a person’s image despite their wishes?',
      isCode: false,
      lines: [
        {
          id: 'consent-group',
          // source: eSafety Commissioner, "Consent and sharing images", https://www.esafety.gov.au/young-people/consent-and-sharing-images
          text: 'Post: My teammate asked me not to post this group photo, but I uploaded it anyway.',
          isProblem: true,
          reason: 'The person explicitly said no, so posting their image disregards their consent.',
        },
        {
          id: 'event-poster',
          // source: eSafety Commissioner, "Consent and sharing images", https://www.esafety.gov.au/young-people/consent-and-sharing-images
          text: 'Post: Here is the public event poster; it contains no attendee photos.',
          isProblem: false,
          safeNote: 'This is an event poster and does not share anyone’s photo.',
        },
      ],
    },
  ],
};
