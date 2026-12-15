interface Paths {
  title: string;
  emoji: string;
  paths: [string, string][];
}

export default [
  {
    title: 'About',
    emoji: '👤',
    paths: [
      ['Career Summary', '/about_me/career_summary'],
      ['Academic Papers', '/about_me/papers']
    ]
  },
  {
    title: 'Portfolio',
    emoji: '💼',
    paths: [
      ['Awards', '/portfolio/awards'],
      ['Leetcode', '/portfolio/leetcode']
    ]
  },
  {
    title: 'Blog',
    emoji: '✍️',
    paths: [['Blog', '/blog']]
  },
  {
    title: 'etc.',
    emoji: '⛳',
    paths: [
      ['Class History', '/classes'],
      ['Fun Stuff', '/etc/fun_stuff']
    ]
  }
] as Paths[];
