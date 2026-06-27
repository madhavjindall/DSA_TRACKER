export function highlightJS(code: string): string {
  if (!code) return '';
  let html = code
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');

  const comments: string[] = [];
  const strings: string[] = [];

  // Protect comments
  html = html.replace(/(\/\/.*|\/\*[\s\S]*?\*\/)/g, (match) => {
    comments.push(`<span style="color: #6a9955; font-style: italic;">${match}</span>`);
    return `___COMMENT_PLACEHOLDER_${comments.length - 1}___`;
  });

  // Protect strings
  html = html.replace(/(["'`])(?:\\.|[^\\])*?\1/g, (match) => {
    strings.push(`<span style="color: #ce9178;">${match}</span>`);
    return `___STRING_PLACEHOLDER_${strings.length - 1}___`;
  });

  // Highlight keywords
  const keywords = /\b(function|const|let|var|return|for|while|if|else|class|new|break|continue|true|false|null|undefined|import|from|export|default|async|await|try|catch)\b/g;
  html = html.replace(keywords, '<span style="color: #569cd6; font-weight: bold;">$&</span>');

  // Highlight standard built-ins and custom methods
  const builtins = /\b(console|log|push|pop|solve|shift|unshift|Map|Set|Array|Math|min|max)\b/g;
  html = html.replace(builtins, '<span style="color: #dcdcaa;">$&</span>');

  // Highlight numeric values
  html = html.replace(/\b(\d+)\b/g, '<span style="color: #b5cea8;">$&</span>');

  // Restore protected strings
  strings.forEach((strHtml, index) => {
    html = html.replace(`___STRING_PLACEHOLDER_${index}___`, strHtml);
  });

  // Restore protected comments
  comments.forEach((commentHtml, index) => {
    html = html.replace(`___COMMENT_PLACEHOLDER_${index}___`, commentHtml);
  });

  return html;
}
