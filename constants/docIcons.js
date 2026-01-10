import {
    RiRocketLine,
    RiDownloadCloudLine,
    RiPlayLine,
    RiBookmarkLine,
    RiBox3Line,
    RiCodeBoxLine,
    RiFileCodeLine,
    RiScissorsLine,
    RiPriceTag3Line,
    RiCalculatorLine,
    RiFunctionLine,
    RiGitBranchLine,
    RiLoopRightLine,
    RiRepeatLine,
    RiListCheck2,
    RiPuzzleLine,
    RiLockLine,
    RiCompass3Line,
    RiBookOpenLine,
    RiSeedlingLine,
    RiFlashlightLine,
    RiFileTextLine,
} from "react-icons/ri";

// Icon per doc slug. Used by the sidebar, the page heading, and related-doc cards.
export const DOC_ICONS = {
    "getting-started": RiRocketLine,
    installation: RiDownloadCloudLine,
    "quick-start": RiPlayLine,
    keywords: RiBookmarkLine,
    "standard-library": RiBox3Line,
    syntax: RiCodeBoxLine,
    examples: RiFileCodeLine,
    snippets: RiScissorsLine,
    variables: RiPriceTag3Line,
    operators: RiCalculatorLine,
    functions: RiFunctionLine,
    "if-else": RiGitBranchLine,
    "for-loop": RiLoopRightLine,
    "while-loop": RiRepeatLine,
    "do-while": RiRepeatLine,
    switch: RiListCheck2,
    enums: RiPuzzleLine,
    constants: RiLockLine,
    scope: RiCompass3Line,
};

// Icon per category id. Used by the sidebar section headings.
export const CATEGORY_ICONS = {
    "getting-started": RiRocketLine,
    reference: RiBookOpenLine,
    basics: RiSeedlingLine,
    "control-flow": RiGitBranchLine,
    advanced: RiFlashlightLine,
};

export const FallbackDocIcon = RiFileTextLine;
