import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';

const SUBSCRIPT_MAP = {
  '0': '₀', '1': '₁', '2': '₂', '3': '₃', '4': '₄',
  '5': '₅', '6': '₆', '7': '₇', '8': '₈', '9': '₉',
  '+': '₊', '-': '₋', '=': '₌', '(': '₍', ')': '₎',
  'a': 'ₐ', 'e': 'ₑ', 'h': 'ₕ', 'i': 'ᵢ', 'j': 'ⱼ',
  'k': 'ₖ', 'l': 'ₗ', 'm': 'ₘ', 'n': 'ₙ', 'o': 'ₒ',
  'p': 'ₚ', 'r': 'ᵣ', 's': 'ₛ', 't': 'ₜ', 'u': 'ᵤ',
  'v': 'ᵥ', 'x': 'ₓ',
};

const SUPERSCRIPT_MAP = {
  '0': '⁰', '1': '¹', '2': '²', '3': '³', '4': '⁴',
  '5': '⁵', '6': '⁶', '7': '⁷', '8': '⁸', '9': '⁹',
  '+': '⁺', '-': '⁻', '=': '⁼', '(': '⁽', ')': '⁾',
  'n': 'ⁿ', 'i': 'ⁱ',
};

const toSub = (str) => str.split('').map((c) => SUBSCRIPT_MAP[c] || c).join('');
const toSup = (str) => str.split('').map((c) => SUPERSCRIPT_MAP[c] || c).join('');

function cleanInlineLatex(expr) {
  return expr
    .replace(/\\(?:text|mathrm|mathbf|mathit|ce)\{([^{}]*)\}/g, '$1')
    .replace(/\\(?:rightleftharpoons|leftrightharpoons)/g, '⇌')
    .replace(/\\(?:rightarrow|to|longrightarrow)/g, '→')
    .replace(/\\(?:leftarrow|longleftarrow)/g, '←')
    .replace(/\\alpha/g, 'α')
    .replace(/\\beta/g, 'β')
    .replace(/\\gamma/g, 'γ')
    .replace(/\\delta/g, 'δ')
    .replace(/\\mu/g, 'μ')
    .replace(/\\pm/g, '±')
    .replace(/\\times/g, '×')
    .replace(/\\cdot/g, '·')
    .replace(/\\approx/g, '≈')
    .replace(/\\leq?/g, '≤')
    .replace(/\\geq?/g, '≥')
    .replace(/\\frac\{1\}\{2\}/g, '½')
    .replace(/_\{([^{}]+)\}/g, (_, s) => toSub(s))
    .replace(/_([0-9+\-])/g, (_, s) => toSub(s))
    .replace(/\^\{([^{}]+)\}/g, (_, s) => toSup(s))
    .replace(/\^([0-9+\-])/g, (_, s) => toSup(s))
    .replace(/\\[,;! ]/g, ' ')
    .replace(/[{}]/g, '')
    .trim();
}

export function formatChemMarkdown(raw = '') {
  if (!raw) return '';
  return raw
    // Preserve fenced code blocks untouched
    .split(/(```[\s\S]*?```)/g)
    .map((segment) => {
      if (segment.startsWith('```')) return segment;
      return segment
        // Convert display math $$...$$
        .replace(/\$\$([\s\S]+?)\$\$/g, (_, expr) => cleanInlineLatex(expr))
        // Convert inline math $...$ (avoid matching plain currency like $100)
        .replace(/\$([^\n$]+?)\$/g, (match, expr) => {
          if (/[\\^_{}]|^[A-Za-z0-9+\-() ]+$/.test(expr) && /[\\^_{}A-Za-z]/.test(expr)) {
            return cleanInlineLatex(expr);
          }
          return match;
        })
        // Catch stray \text{CO}_2 even without $ wrappers
        .replace(/\\(?:text|mathrm|ce)\{([^{}]*)\}(?:_\{([^{}]+)\}|_([0-9+\-]))?/g, (_, base, sub1, sub2) => {
          const sub = sub1 || sub2 || '';
          return sub ? `${base}${toSub(sub)}` : base;
        });
    })
    .join('');
}

export default function MarkdownView({ content, className = '' }) {
  return (
    <div className={`pharma-markdown ${className}`}>
      <ReactMarkdown remarkPlugins={[remarkGfm]}>
        {formatChemMarkdown(content)}
      </ReactMarkdown>
    </div>
  );
}
