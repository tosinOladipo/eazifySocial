import type { ComponentType } from "react";
import { FaCalendarCheck } from "react-icons/fa6";
import { VscFileMediaCompact } from "react-icons/vsc";
import { HiMiniMegaphone } from "react-icons/hi2";
import { FaRegNoteSticky } from "react-icons/fa6";

export type ContentType = {
    icon: ComponentType;
    title: string;
    bgColor?: string;
    textColor?: string;
    description: string;
    url?: string;
}

export const contents: ContentType[] = [
    {
        icon: FaCalendarCheck,
        title: 'Content Calendar',
        bgColor: 'bg-red-100',
        textColor: 'text-red-600',
        description: 'Curate and schedule engaging content',
        url: "/projects/content/calendar"
    },
    {
        icon: VscFileMediaCompact,
        title: 'Blog and Articles',
        bgColor: 'bg-blue-100',
        textColor: 'text-blue-600',
        description: 'Create long-form SEO-optimized articles',
    },
    {
        icon: HiMiniMegaphone,
        title: 'Ad Copy',
        bgColor: 'bg-green-100',
        textColor: 'text-green-600',
        description: 'Generate high-converting ad copy',
    },
    {
        icon: FaRegNoteSticky,
        title: 'X/Twitter thread',
        bgColor: 'bg-yellow-100',
        textColor: 'text-yellow-600',
        description: 'Craft engaging thread narratives',
    },
    {
        icon: FaRegNoteSticky,
        title: 'Online Reputation Manual',
        bgColor: 'bg-yellow-100',
        textColor: 'text-yellow-600',
        description: 'Manage your online reputation', 
    },
     {
        icon: HiMiniMegaphone,
        title: 'Content Pillars',
        bgColor: 'bg-green-100',
        textColor: 'text-green-600',
        description: 'Generate high-converting ad copy',
        url: "/projects/content/pillars"
    },
    
]