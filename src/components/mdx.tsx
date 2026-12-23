import defaultMdxComponents from 'fumadocs-ui/mdx';
import { Tab, Tabs } from 'fumadocs-ui/components/tabs';
import type { MDXComponents } from 'mdx/types';
import { ComposerDemo } from '@/components/composer-demo';
import { Preview } from '@/components/preview';
import { PromptComposer } from '@/components/ui/prompt-composer';
import { AIButton } from '@/components/ui/ai-button';
import { Caveat } from '@/components/ui/caveat';
import { Parameters } from '@/components/ui/parameters';
import { ResponseActions } from '@/components/ui/response-actions';
import { InlineAction } from '@/components/ui/inline-action';
import { FollowUp } from '@/components/ui/follow-up';
import { AttachmentComposer } from '@/components/ui/attachment-composer';
import { PrivateComposer } from '@/components/ui/private-composer';
import { CheckboxGroup } from '@/components/ui/checkbox-group';
import { RadioCards } from '@/components/ui/radio-cards';
import { ToneMixer } from '@/components/ui/tone-mixer';
import { RangeSlider } from '@/components/ui/range-slider';
import { ValueSlider } from '@/components/ui/value-slider';
import { RevealContent } from '@/components/ui/reveal-content';
import { AnswerCompare } from '@/components/ui/answer-compare';
import { SourceCitations } from '@/components/ui/source-citations';
import { StreamControl } from '@/components/ui/stream-control';
import {
  ActionApprovalDemo,
  AgentStepsDemo,
  AIBadgeDemo,
  AnswerSkeletonDemo,
  CommandMenuDemo,
  JobToastDemo,
  ReasoningDisclosureDemo,
  ActionButtonDemo,
  IconButtonDemo,
  SegmentedControlDemo,
  SettingSwitchDemo,
  VoiceSwitchDemo,
} from '@/components/demos';

export function getMDXComponents(components?: MDXComponents) {
  return {
    ...defaultMdxComponents,
    Tab,
    Tabs,
    // Live component demos available in any MDX file.
    ComposerDemo,
    Preview,
    PromptComposer,
    AIButton,
    Caveat,
    Parameters,
    ResponseActions,
    InlineAction,
    FollowUp,
    AttachmentComposer,
    PrivateComposer,
    CheckboxGroup,
    RadioCards,
    ToneMixer,
    RangeSlider,
    ValueSlider,
    RevealContent,
    ActionButtonDemo,
    IconButtonDemo,
    SegmentedControlDemo,
    SettingSwitchDemo,
    VoiceSwitchDemo,
    AnswerCompare,
    SourceCitations,
    StreamControl,
    ActionApprovalDemo,
    AgentStepsDemo,
    AIBadgeDemo,
    AnswerSkeletonDemo,
    CommandMenuDemo,
    JobToastDemo,
    ReasoningDisclosureDemo,
    ...components,
  } satisfies MDXComponents;
}

export const useMDXComponents = getMDXComponents;

declare global {
  type MDXProvidedComponents = ReturnType<typeof getMDXComponents>;
}
