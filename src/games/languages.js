export default {
  instructions:
    'Place each language on the timeline at the year it was first released to the public.',
  cardsTitle: 'Programming Language Cards',
  timelineTitle: 'First Public Release',
  pointsPerMatch: 20,
  items: [
    {
      id: 'fortran',
      marker: '1957',
      title: 'FORTRAN',
      // source: IBM, "The FORTRAN Automatic Coding System" (1957), https://www.ibm.com/history/fortran
      detail: 'Made scientific and engineering calculations much easier to express and run on computers.',
    },
    {
      id: 'c',
      marker: '1972',
      title: 'C',
      // source: Dennis M. Ritchie, "The Development of the C Language", Bell Labs (1993), https://www.bell-labs.com/usr/dmr/www/chist.html
      detail: 'Helped make portable system software practical, including the Unix operating system.',
    },
    {
      id: 'python',
      marker: '1991',
      title: 'Python',
      // source: Python Software Foundation, "Python's History", https://docs.python.org/3/license.html#history-of-the-software
      detail: 'Introduced a readable, general-purpose language that supports rapid development.',
    },
    {
      id: 'java',
      marker: '1995',
      title: 'Java',
      // source: Oracle, "Java Technology: The Early Years", https://www.oracle.com/java/technologies/
      detail: 'Popularised the goal of running the same program across different platforms.',
    },
    {
      id: 'rust',
      marker: '2010',
      title: 'Rust',
      // source: Rust Blog, "Announcing Rust 1.0" (2015), https://blog.rust-lang.org/2015/05/15/Rust-1.0/
      detail: 'The project became open source in 2010; its first stable 1.0 release followed in 2015, focusing on memory safety and performance.',
    },
  ],
};
