export function highlightJS(code: string): string {
  if (!code) return '';
  let html = code
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');

  const comments: string[] = [];
  const strings: string[] = [];

  // Protect comments (line and block comments)
  html = html.replace(/(\/\/.*|\/\*[\s\S]*?\*\/)/g, (match) => {
    comments.push(`<span style="color: #6a9955; font-style: italic;">${match}</span>`);
    return `___COMMENT_PLACEHOLDER_${comments.length - 1}___`;
  });

  // Protect strings (double quote, single quote, template literal)
  html = html.replace(/(["'`])(?:\\.|[^\\])*?\1/g, (match) => {
    strings.push(`<span style="color: #ce9178;">${match}</span>`);
    return `___STRING_PLACEHOLDER_${strings.length - 1}___`;
  });

  // Highlight control flow keywords in purple (like VS Code / Monaco)
  const controlKeywords = /\b(return|if|else|for|while|do|break|continue|switch|case|default|try|catch|finally|throw)\b/g;
  html = html.replace(controlKeywords, '<span style="color: #c586c0;">$&</span>');

  // Highlight declaration keywords in blue
  const declKeywords = /\b(function|const|let|var|class|new|import|from|export|default|async|await|extends|implements|interface|type|public|private|protected|static)\b/g;
  html = html.replace(declKeywords, '<span style="color: #569cd6;">$&</span>');

  // Highlight special values and references
  const valueKeywords = /\b(true|false|null|undefined|this|super)\b/g;
  html = html.replace(valueKeywords, '<span style="color: #569cd6;">$&</span>');

  // Highlight standard built-ins and custom methods (words followed by parenthesis)
  html = html.replace(/\b(\w+)(?=\s*\()/g, '<span style="color: #dcdcaa;">$1</span>');

  // Highlight types and class names (capitalized words)
  html = html.replace(/\b([A-Z]\w*)\b/g, '<span style="color: #4ec9b0;">$1</span>');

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
