import React, { useState, useEffect } from 'react';
import { Sparkles, Terminal, FileText, CheckCircle2 } from 'lucide-react';

/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

interface ChatMessage {
  id: string;
  sender: 'ai' | 'user';
  text: string;
  timestamp: string;
}

export const ChatbotMockup: React.FC = () => {
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: "m-1",
      sender: "ai",
      text: "Welcome to Quimigrate.AI. Let's begin compiling your Form I-140 (Petitioner for Alien Worker). What is your country of birth?",
      timestamp: "10:02 AM"
    }
  ]);
  const [isTyping, setIsTyping] = useState(false);
  const [stepIndex, setStepIndex] = useState(0);
  const [completedSteps, setCompletedSteps] = useState<string[]>([]);

  const scripts = [
    {
      userResp: "Federal Republic of Germany",
      aiReply: "Excellent. Checking Form I-140 eligibility requirements. Please state your desired visa category (e.g., EB-1A Extraordinary Ability, EB-2 National Interest Waiver).",
      checkDone: "Country Profile Initialized"
    },
    {
      userResp: "EB-2 National Interest Waiver (NIW)",
      aiReply: "Understood. The system has pre-loaded Form I-140 Part 2. Let's capture your primary academic degree to verify equivalent criteria.",
      checkDone: "Visa Stream set to EB-2 NIW"
    },
    {
      userResp: "Ph.D. in Computer Science with 8 publications",
      aiReply: "Impressive credentials! I have automatically populated and validated Form I-140 Part 4, Section 5, and linked your publications to the criteria ledger. Generating checklist...",
      checkDone: "Ph.D. Academic Verification Linked"
    }
  ];

  useEffect(() => {
    if (stepIndex >= scripts.length) {
      // Loop simulator
      const resetTimer = setTimeout(() => {
        setMessages([
          {
            id: "m-1",
            sender: "ai",
            text: "Welcome to Quimigrate.AI. Let's begin compiling your Form I-140 (Petitioner for Alien Worker). What is your country of birth?",
            timestamp: "10:02 AM"
          }
        ]);
        setCompletedSteps([]);
        setStepIndex(0);
      }, 7000);
      return () => clearTimeout(resetTimer);
    }

    const flowTimer = setTimeout(() => {
      // 1. Simulate user typing response
      const userMessage: ChatMessage = {
        id: `user-${stepIndex}`,
        sender: 'user',
        text: scripts[stepIndex].userResp,
        timestamp: "10:03 AM"
      };
      setMessages(prev => [...prev, userMessage]);

      // 2. Simulate AI thinking
      setIsTyping(true);

      const aiTimer = setTimeout(() => {
        setIsTyping(false);
        const aiMessage: ChatMessage = {
          id: `ai-${stepIndex}`,
          sender: 'ai',
          text: scripts[stepIndex].aiReply,
          timestamp: "10:03 AM"
        };
        setMessages(prev => [...prev, aiMessage]);
        setCompletedSteps(prev => [...prev, scripts[stepIndex].checkDone]);
        setStepIndex(prev => prev + 1);
      }, 2500);

      return () => clearTimeout(aiTimer);
    }, 4500);

    return () => clearTimeout(flowTimer);
  }, [stepIndex]);

  return (
    <div className="relative w-full max-w-lg mx-auto bg-white rounded-2xl shadow-xl border border-brand-accent overflow-hidden transition-all duration-300 hover:shadow-2xl">
      {/* Top simulated bar */}
      <div className="bg-brand-primary text-white p-4 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="relative">
            <div className="h-10 w-10 rounded-full bg-brand-light/20 flex items-center justify-center border border-brand-mint/40">
              <Sparkles className="h-5 w-5 text-brand-mint animate-pulse-subtle" />
            </div>
            <span className="absolute bottom-0 right-0 h-3 w-3 rounded-full bg-brand-emerald border-2 border-brand-primary" />
          </div>
          <div>
            <h4 className="text-sm font-semibold tracking-wide">Quimigrate AI Assistant</h4>
            <span className="text-xs text-brand-accent/80 font-mono">Form-Filing Companion</span>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <div className="rounded-md bg-brand-light/10 px-2 py-1 flex items-center gap-1.5">
            <span className="h-2 w-2 rounded-full bg-brand-mint animate-ping" />
            <span className="text-[10px] font-mono text-brand-light opacity-90">Auto-Drafting</span>
          </div>
        </div>
      </div>

      {/* Main chat window */}
      <div className="h-80 overflow-y-auto p-4 flex flex-col gap-3 bg-brand-light/10">
        {messages.map((m) => (
          <div
            key={m.id}
            className={`flex flex-col max-w-[85%] ${m.sender === 'user' ? 'self-end items-end' : 'self-start items-start'}`}
          >
            <div
              className={`rounded-2xl px-4 py-3 text-xs leading-relaxed ${
                m.sender === 'user'
                  ? 'bg-brand-primary text-white rounded-tr-sm'
                  : 'bg-white text-brand-dark border border-brand-accent/60 rounded-tl-sm shadow-sm'
              }`}
            >
              {m.text}
            </div>
            <span className="text-[9px] text-brand-secondary/70 font-mono mt-1 px-1">{m.timestamp}</span>
          </div>
        ))}

        {isTyping && (
          <div className="self-start bg-white border border-brand-accent/60 rounded-2xl rounded-tl-sm px-4 py-3 flex gap-1 items-center shadow-xs">
            <span className="h-2 w-2 rounded-full bg-brand-mint animate-bounce" style={{ animationDelay: '0ms' }} />
            <span className="h-2 w-2 rounded-full bg-brand-mint animate-bounce" style={{ animationDelay: '150ms' }} />
            <span className="h-2 w-2 rounded-full bg-brand-mint animate-bounce" style={{ animationDelay: '300ms' }} />
          </div>
        )}
      </div>

      {/* Bottom checklist output indicator showing completed steps */}
      <div className="border-t border-brand-accent bg-white p-3.5">
        <div className="flex items-center justify-between mb-2">
          <span className="text-[10px] font-mono font-semibold tracking-wider text-brand-primary flex items-center gap-1">
            <FileText className="h-3.5 w-3.5 text-brand-mint" />
            LIVE G-28 & I-140 CHECKS
          </span>
          <span className="text-[10px] font-mono text-brand-secondary">
            {completedSteps.length} of 3 complete
          </span>
        </div>
        <div className="flex flex-col gap-1.5">
          {completedSteps.length === 0 ? (
            <div className="text-[11px] text-brand-secondary/60 italic font-mono px-1 py-1 bg-brand-light/40 rounded-md border border-brand-accent/40 text-center">
              Awaiting conversational input to compile petition fields...
            </div>
          ) : (
            completedSteps.map((step, idx) => (
              <div
                key={idx}
                className="flex items-center gap-2 text-xs text-brand-primary font-mono py-1 px-2 rounded-md bg-brand-light/30 border border-brand-accent/50 animate-fade-in"
              >
                <CheckCircle2 className="h-4 w-4 text-brand-mint shrink-0" />
                <span className="truncate">{step}</span>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
};
