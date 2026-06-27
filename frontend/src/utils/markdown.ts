export function parseMarkdown(text: string): string {
  if (!text) return '<p style="color: var(--muted); font-style: italic;">No notes written yet. Start typing in the notes tab...</p>';
  
  let html = text
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
    
  html = html.replace(/^### (.*$)/gim, '<h4 style="font-family:\'Lora\',serif; margin-top: 14px; margin-bottom: 6px; color: var(--accent); font-weight:600;">$1</h4>');
  html = html.replace(/^## (.*$)/gim, '<h3 style="font-family:\'Lora\',serif; margin-top: 18px; margin-bottom: 8px; border-bottom: 1px solid var(--border); padding-bottom: 4px; color: var(--text); font-weight:600;">$1</h3>');
  html = html.replace(/^# (.*$)/gim, '<h2 style="font-family:\'Lora\',serif; margin-top: 22px; margin-bottom: 10px; color: var(--text); font-weight:700;">$1</h2>');
  
  html = html.replace(/\*\*(.*?)\*\*/g, '<strong style="color: var(--text); font-weight: 600;">$1</strong>');
  html = html.replace(/\*(.*?)\*/g, '<em>$1</em>');
  html = html.replace(/```([\s\S]*?)```/gm, '<pre style="background: #0c0b0b; border: 1px solid var(--border); padding: 10px; border-radius: 6px; font-family:\'JetBrains Mono\',monospace; font-size: 0.78rem; overflow-x: auto; margin: 12px 0; color: #f27b50; line-height: 1.4;"><code style="white-space: pre-wrap;">$1</code></pre>');
  html = html.replace(/`(.*?)`/g, '<code style="background: rgba(242,123,80,0.08); color: var(--accent); padding: 2px 5px; border-radius: 4px; font-family:\'JetBrains Mono\',monospace; font-size: 0.8rem;">$1</code>');
  
  const lines = html.split('\n');
  let inList = false;
  for (let i = 0; i < lines.length; i++) {
    const line = lines[i].trim();
    if (line.startsWith('- ') || line.startsWith('* ')) {
      const content = line.substring(2);
      if (!inList) {
        lines[i] = '<ul style="margin: 8px 0; padding-left: 20px; list-style-type: disc;">\n<li style="margin-bottom: 4px;">' + content + '</li>';
        inList = true;
      } else {
        lines[i] = '<li style="margin-bottom: 4px;">' + content + '</li>';
      }
    } else {
      if (inList) {
        lines[i] = '</ul>\n' + lines[i];
        inList = false;
      }
    }
  }
  if (inList) {
    lines[lines.length - 1] += '\n</ul>';
  }
  html = lines.join('\n');
  
  html = html.split('\n').map(line => {
    const trimmed = line.trim();
    if (!trimmed) return '';
    if (trimmed.startsWith('<h') || trimmed.startsWith('<pre') || trimmed.startsWith('<code') || trimmed.startsWith('<ul') || trimmed.startsWith('<li') || trimmed.startsWith('</ul')) {
      return line;
    }
    return '<p style="margin-bottom: 8px; line-height: 1.6; font-size: 0.88rem; font-family:\'Inter\', sans-serif;">' + line + '</p>';
  }).join('\n');
  
  return html;
}
