import React from 'react';
import { Sparkles } from 'lucide-react';
import {
  SimpleIcon,
  siClaude,
  siCrewai,
  siCursor,
  siGithubcopilot,
  siGooglegemini,
  siLangchain,
  siMeta,
  siN8n,
  siPerplexity,
  siZapier,
} from 'simple-icons';
import { PageId } from '../types';

type Tool = [name: string, logo?: SimpleIcon];

// ChatGPT has no logo in the icon library, so it gets a neutral mark.
const chatGpt: Tool = ['ChatGPT'];
const coding: Tool[] = [['GitHub Copilot', siGithubcopilot], ['Cursor', siCursor], ['Claude Code', siClaude]];

// Only the tools that fit each service.
const TOOLS: Partial<Record<PageId, Tool[]>> = {
  'ai-development': [chatGpt, ['Claude', siClaude], ['Gemini', siGooglegemini], ['Llama', siMeta]],
  'agentic-ai': [['LangChain', siLangchain], ['CrewAI', siCrewai], ['n8n', siN8n], ['Zapier', siZapier]],
  'mobile-app-development': coding,
  'web-app-development': coding,
  'software-consulting': [chatGpt, ['Claude', siClaude], ['Perplexity', siPerplexity]],
};

export const ToolRow: React.FC<{ service: PageId }> = ({ service }) => {
  const tools = TOOLS[service];
  if (!tools) return null;

  return (
    <div className="mt-3">
      <div className="text-[10px] font-semibold uppercase tracking-[0.18em] text-white/50 mb-1.5">AI tools</div>
      <ul className="flex flex-wrap gap-1.5">
        {tools.map(([name, logo]) => (
          <li
            key={name}
            className="inline-flex items-center gap-1.5 rounded-lg border border-white/15 bg-white/[0.07] py-1 pl-1 pr-2.5 text-[11px] font-semibold"
          >
            <span aria-hidden="true" className="w-5 h-5 rounded-md bg-white text-[#142D49] flex items-center justify-center">
              {logo ? (
                <svg viewBox="0 0 24 24" className="w-3.5 h-3.5" fill={`#${logo.hex}`}>
                  <path d={logo.path} />
                </svg>
              ) : (
                <Sparkles className="w-3.5 h-3.5" />
              )}
            </span>
            {name}
          </li>
        ))}
      </ul>
    </div>
  );
};
