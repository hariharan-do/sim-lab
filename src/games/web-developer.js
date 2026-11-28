export default {
  instructions:
    'Assemble the HTML, CSS, and JS blocks in the right order to build a working web page.',
  bankTitle: 'Web Blocks',
  fileName: 'index.html',
  runLabel: 'Render Page',
  successMessage: 'Page rendered! Structure, styles, and script are all in place.',
  orderHint: 'Hint: Document/Head → CSS Style → Body Content → Script → Closing Tags.',
  outputTitle: 'Rendered Page Preview',
  outputPreview: 'Welcome to Sim Lab! (Styled header + interactive button active)',
  blocks: [
    {
      id: 'head',
      label: 'HTML Head',
      code: '<!DOCTYPE html>\n<html><head><title>Sim Lab</title>',
      badge: 'bg-peach-200 text-orange-950',
    },
    {
      id: 'css',
      label: 'CSS Style',
      code: '  <style>h1 { color: #6366f1; }</style>\n</head>',
      badge: 'bg-skytoy-200 text-sky-950',
    },
    {
      id: 'body',
      label: 'HTML Body',
      code: '<body>\n  <h1>Welcome to Sim Lab!</h1>\n  <button id="go">Say Hi</button>',
      badge: 'bg-lavender-200 text-indigo-950',
    },
    {
      id: 'js',
      label: 'JS Script',
      code: '  <script>go.onclick = () => alert("Hi!");</script>',
      badge: 'bg-amber-200 text-amber-950',
    },
    {
      id: 'close',
      label: 'Closing Tags',
      code: '</body></html>',
      badge: 'bg-mint-200 text-emerald-950',
    },
  ],
};
