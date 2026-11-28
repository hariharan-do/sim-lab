export default {
  instructions:
    'Route each production cue to the role or tool that handles it in this theatre workflow.',
  cardsTitle: 'Production Cues',
  timelineTitle: 'Theatre Production Route',
  pointsPerMatch: 12,
  items: [
    {
      id: 'lighting-look',
      marker: 'Lighting',
      title: 'Change the stage wash for the next scene',
      // source: ETC, Eos Family User Manual, "Cues", https://www.etcconnect.com/Products/Lighting-Consoles/Eos-Family/Documentation.aspx
      detail: 'The lighting console stores and plays back programmed lighting looks.',
    },
    {
      id: 'sound-playback',
      marker: 'Sound',
      title: 'Play the recorded storm effect',
      // source: Figure 53, QLab 5 Documentation, "Audio", https://qlab.app/docs/v5/audio/
      detail: 'The sound desk or playback system runs the audio cue for the operator.',
    },
    {
      id: 'cue-order',
      marker: 'Cue stack',
      title: 'Keep scene-change cues in show order',
      // source: ETC, Eos Family User Manual, "Cue List", https://www.etcconnect.com/Products/Lighting-Consoles/Eos-Family/Documentation.aspx
      detail: 'A cue stack or cue list stores cues in the order they are intended to run.',
    },
    {
      id: 'stage-manager-call',
      marker: 'Stage manager',
      title: 'Call “Standby lights and sound … Go”',
      // source: Stage Managers' Association, "What is a Stage Manager?", https://www.stagemanagers.org/what-is-a-stage-manager/
      detail: 'The stage manager coordinates the show and calls cues at the appropriate moment.',
    },
    {
      id: 'sound-level',
      marker: 'Sound desk',
      title: 'Balance a live microphone against the music',
      // source: Yamaha, Sound Reinforcement Handbook resources, https://www.yamahaproaudio.com/
      detail: 'The sound operator uses the audio console to control and balance sound sources.',
    },
    {
      id: 'lighting-fade',
      marker: 'Lighting console',
      title: 'Fade the work lights down before the scene',
      // source: ETC, Eos Family User Manual, "Fades and Timing", https://www.etcconnect.com/Products/Lighting-Consoles/Eos-Family/Documentation.aspx
      detail: 'The lighting console controls the programmed intensity and timing of a lighting cue.',
    },
    {
      id: 'prompt-book',
      marker: 'Stage manager',
      title: 'Track the next sound and lighting cues',
      // source: Stage Managers' Association, "What is a Stage Manager?", https://www.stagemanagers.org/what-is-a-stage-manager/
      detail: 'The stage manager tracks cue points in the prompt book so the team can follow the planned sequence.',
    },
    {
      id: 'cue-timing',
      marker: 'Stage manager',
      title: 'Hold the next cue until the actor reaches the mark',
      // source: Stage Managers' Association, "What is a Stage Manager?", https://www.stagemanagers.org/what-is-a-stage-manager/
      detail: 'The stage manager follows the performance and calls the cue when its trigger occurs.',
    },
  ],
};
