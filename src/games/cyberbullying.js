export default {
  instructions:
    'Match each online harm scenario to the best upstander response or prevention strategy.',
  leftTitle: 'Scenario / Type',
  rightTitle: 'Best Upstander Response',
  pointsPerMatch: 15,
  items: [
    {
      id: 'exclusion',
      label: 'Group Chat Exclusion',
      // source: StopBullying.gov — Digital Exclusion & Inclusion Practices
      hint: 'Inviting the excluded peer and refusing to join the pile-on breaks social isolation.',
      targetBody: 'A classmate is kicked from a study chat. Invite them back or message them kindly.',
    },
    {
      id: 'rumors',
      label: 'Spreading Rumors',
      // source: Common Sense Education — Digital Citizenship Curriculum
      hint: 'Refusing to forward unverified gossip and flagging false posts stops viral harm.',
      targetBody: 'Someone posts a fake rumor about a peer. Do not share it; report and correct.',
    },
    {
      id: 'impersonation',
      label: 'Fake Impersonation Account',
      // source: StopBullying.gov — Reporting Impersonation & Fake Profiles
      hint: 'Documenting evidence and reporting impersonation gets fake accounts removed.',
      targetBody: 'An account uses a friend’s photo to mock others. Screenshot proof and report it.',
    },
    {
      id: 'harassment',
      label: 'Repeated Mean DMs',
      // source: Cyberbullying Research Center — Block, Document, Report Protocol
      hint: 'Blocking the sender, saving screenshots, and telling a trusted adult protects safety.',
      targetBody: 'Targeted insults arrive daily. Save evidence, block the sender, and tell an adult.',
    },
    {
      id: 'doxxing',
      label: 'Sharing Private Info (Doxxing)',
      // source: National Cybersecurity Alliance — Protecting Personal Information Online
      hint: 'Never repost personal addresses; report immediately for urgent platform takedown.',
      targetBody: 'Someone leaks a home address online. Report for immediate removal and alert help.',
    },
    {
      id: 'bystander-shift',
      label: 'Public Comment Pile-On',
      // source: APA / UNICEF — Upstander Intervention in Online Harassment
      hint: 'Posting a supportive comment for the target shifts norms without escalating a fight.',
      targetBody: 'A creator is flooded with cruel comments. Leave genuine support and report abuse.',
    },
  ],
};
