import defaultMdxComponents from 'fumadocs-ui/mdx';
import type { MDXComponents } from 'mdx/types';
import { SemanticColors } from '@/components/foundations/semantic-colors';
import { PaletteColors } from '@/components/foundations/palette-colors';
import { RadiusPreview } from '@/components/foundations/radius-preview';
import { ShadowsPreview } from '@/components/foundations/shadows-preview';
import { TypographyPreview } from '@/components/foundations/typography-preview';
import { FocusRingPreview } from '@/components/foundations/focus-ring-preview';
import { ButtonPlayground } from '@/components/previews/button/playground';
import { ButtonApiReference } from '@/components/previews/button/api';
import {
  ButtonSectionControls,
  ButtonSectionAction,
  ButtonSelectionToolbar,
  ButtonInlineActions,
  ButtonStackedActions,
  ButtonLiveClassCard,
} from '@/components/previews/button/examples';
import { BadgePlayground } from '@/components/previews/badge/playground';
import { BadgeApiReference } from '@/components/previews/badge/api';
import {
  BadgeEventStatus,
  BadgeCallMeta,
  BadgeListStatus,
  BadgeRowTags,
  BadgeReactions,
} from '@/components/previews/badge/examples';
import { TabButtonsPlayground } from '@/components/previews/tab-buttons/playground';
import { TabButtonsApiReference } from '@/components/previews/tab-buttons/api';
import {
  TabButtonsSettingsRows,
  TabButtonsToolbar,
  TabButtonsViewToggle,
  TabButtonsFluid,
  TabButtonsInspectorRows,
  TabButtonsInboxCounts,
} from '@/components/previews/tab-buttons/examples';
import { SwitchPlayground } from '@/components/previews/switch/playground';
import { SwitchApiReference } from '@/components/previews/switch/api';
import { SwitchIcons, SwitchToolbar } from '@/components/previews/switch/examples';
import { TextInputPlayground } from '@/components/previews/text-input/playground';
import { TextInputApiReference } from '@/components/previews/text-input/api';
import {
  TextInputSearch,
  TextInputPrice,
  TextInputEmailField,
  TextInputTypes,
} from '@/components/previews/text-input/examples';
import { TextareaPlayground } from '@/components/previews/textarea/playground';
import { TextareaApiReference } from '@/components/previews/textarea/api';
import { TextareaCommentBox, TextareaBio } from '@/components/previews/textarea/examples';
import { CheckboxPlayground } from '@/components/previews/checkbox/playground';
import { CheckboxApiReference } from '@/components/previews/checkbox/api';
import {
  CheckboxIndeterminate,
  CheckboxSettingsList,
  CheckboxHorizontalGroup,
  CheckboxSettingRow,
} from '@/components/previews/checkbox/examples';
import { SkeletonList, SkeletonCard, SkeletonText } from '@/components/previews/skeleton/examples';
import { DividerPlayground } from '@/components/previews/divider/playground';
import { DividerApiReference } from '@/components/previews/divider/api';
import { DividerToolbar, DividerOlderComments } from '@/components/previews/divider/examples';
import { ProgressPlayground } from '@/components/previews/progress/playground';
import { ProgressApiReference } from '@/components/previews/progress/api';
import {
  ProgressAnimated,
  ProgressStorage,
  ProgressOnboarding,
  ProgressMultiStepForm,
} from '@/components/previews/progress/examples';
import { AlertPlayground } from '@/components/previews/alert/playground';
import { AlertApiReference } from '@/components/previews/alert/api';
import {
  AlertDismissibleRows,
  AlertThemedRows,
  AlertBanners,
  AlertImportProgress,
} from '@/components/previews/alert/examples';
import { RatingPlayground } from '@/components/previews/rating/playground';
import { RatingApiReference } from '@/components/previews/rating/api';
import {
  RatingReviewForm,
  RatingHalfStep,
  RatingCustomIcon,
  RatingCustomSlot,
} from '@/components/previews/rating/examples';
import { RadioPlayground } from '@/components/previews/radio/playground';
import { RadioApiReference } from '@/components/previews/radio/api';
import { RadioRequired, RadioSettingsList } from '@/components/previews/radio/examples';
import { AvatarPlayground } from '@/components/previews/avatar/playground';
import { AvatarApiReference } from '@/components/previews/avatar/api';
import { AvatarCommentThread, AvatarPresence, AvatarWorkspaces } from '@/components/previews/avatar/examples';
import { PopoverApiReference } from '@/components/previews/popover/api';
import { PopoverFieldHelp, PopoverFilterPanel, PopoverColorPicker } from '@/components/previews/popover/examples';
import { DropdownPlayground } from '@/components/previews/dropdown/playground';
import { DropdownApiReference } from '@/components/previews/dropdown/api';
import { DropdownSimple, DropdownKebabMenu } from '@/components/previews/dropdown/examples';
import { TabsPlayground } from '@/components/previews/tabs/playground';
import { TabsApiReference } from '@/components/previews/tabs/api';
import { TabsUnderline, TabsIconRail, TabsShorthand } from '@/components/previews/tabs/examples';
import { ErrorMessagePlayground } from '@/components/previews/error-message/playground';
import { ErrorMessageApiReference } from '@/components/previews/error-message/api';
import { ErrorMessageServerError, ErrorMessageSeveralMessages } from '@/components/previews/error-message/examples';
import { FormLabelPlayground } from '@/components/previews/form-label/playground';
import { FormLabelApiReference } from '@/components/previews/form-label/api';
import { FormLabelColorField } from '@/components/previews/form-label/examples';
import { LoadingTextApiReference } from '@/components/previews/loading-text/api';
import { LoadingTextActivityFeed, LoadingTextAutosave } from '@/components/previews/loading-text/examples';
import { KeyboardShortcutPlayground } from '@/components/previews/keyboard-shortcut/playground';
import { KeyboardShortcutApiReference } from '@/components/previews/keyboard-shortcut/api';
import {
  KeyboardShortcutSearchTrigger,
  KeyboardShortcutPaletteFooter,
  KeyboardShortcutDeleteRow,
} from '@/components/previews/keyboard-shortcut/examples';
import { PasswordPlayground } from '@/components/previews/password/playground';
import { PasswordApiReference } from '@/components/previews/password/api';
import { PasswordSignIn, PasswordNewPassword } from '@/components/previews/password/examples';
import { IconApiReference } from '@/components/previews/icon/api';
import { IconLucide, IconSpaces, IconComponentIcon } from '@/components/previews/icon/examples';
import { HoverCardApiReference } from '@/components/previews/hover-card/api';
import { HoverCardExample, HoverCardLinkPreview, HoverCardAssignees } from '@/components/previews/hover-card/examples';
import { ScrollAreaApiReference } from '@/components/previews/scroll-area/api';
import { ScrollAreaDefault, ScrollAreaWideTable } from '@/components/previews/scroll-area/examples';
import { SliderPlayground } from '@/components/previews/slider/playground';
import { SliderApiReference } from '@/components/previews/slider/api';
import { SliderRange, SliderNegativeValues, SliderValueCommit } from '@/components/previews/slider/examples';
import { DurationPlayground } from '@/components/previews/duration/playground';
import { DurationApiReference } from '@/components/previews/duration/api';
import { DurationRealWorld, DurationSlaPolicy } from '@/components/previews/duration/examples';
import { TooltipPlayground, TooltipApiReference, TooltipGroup, TooltipShortcut, TooltipExample } from '@/components/previews/tooltip/stories';
import { DialogPlayground, DialogApiReference, DialogShare } from '@/components/previews/dialog/stories';
import { ContextMenuSimple, ContextMenuGroups, ContextMenuApiReference } from '@/components/previews/context-menu/stories';
import { SelectPlayground, SelectFooter, SelectApiReference } from '@/components/previews/select/stories';
import { ComboboxClearable, ComboboxCreate, ComboboxApiReference } from '@/components/previews/combobox/stories';
import { FormControlFields, FormControlApiReference } from '@/components/previews/form-control/stories';

export function getMDXComponents(components?: MDXComponents) {
  return {
    ...defaultMdxComponents,
    SemanticColors,
    PaletteColors,
    RadiusPreview,
    ShadowsPreview,
    TypographyPreview,
    FocusRingPreview,
    ButtonPlayground,
    ButtonApiReference,
    ButtonSectionControls,
    ButtonSectionAction,
    ButtonSelectionToolbar,
    ButtonInlineActions,
    ButtonStackedActions,
    ButtonLiveClassCard,
    BadgePlayground,
    BadgeApiReference,
    BadgeEventStatus,
    BadgeCallMeta,
    BadgeListStatus,
    BadgeRowTags,
    BadgeReactions,
    TabButtonsPlayground,
    TabButtonsApiReference,
    TabButtonsSettingsRows,
    TabButtonsToolbar,
    TabButtonsViewToggle,
    TabButtonsFluid,
    TabButtonsInspectorRows,
    TabButtonsInboxCounts,
    SwitchPlayground,
    SwitchApiReference,
    SwitchIcons,
    SwitchToolbar,
    TextInputPlayground,
    TextInputApiReference,
    TextInputSearch,
    TextInputPrice,
    TextInputEmailField,
    TextInputTypes,
    TextareaPlayground,
    TextareaApiReference,
    TextareaCommentBox,
    TextareaBio,
    CheckboxPlayground,
    CheckboxApiReference,
    CheckboxIndeterminate,
    CheckboxSettingsList,
    CheckboxHorizontalGroup,
    CheckboxSettingRow,
    SkeletonList,
    SkeletonCard,
    SkeletonText,
    DividerPlayground,
    DividerApiReference,
    DividerToolbar,
    DividerOlderComments,
    ProgressPlayground,
    ProgressApiReference,
    ProgressAnimated,
    ProgressStorage,
    ProgressOnboarding,
    ProgressMultiStepForm,
    AlertPlayground,
    AlertApiReference,
    AlertDismissibleRows,
    AlertThemedRows,
    AlertBanners,
    AlertImportProgress,
    RatingPlayground,
    RatingApiReference,
    RatingReviewForm,
    RatingHalfStep,
    RatingCustomIcon,
    RatingCustomSlot,
    RadioPlayground,
    RadioApiReference,
    RadioRequired,
    RadioSettingsList,
    AvatarPlayground,
    AvatarApiReference,
    AvatarCommentThread,
    AvatarPresence,
    AvatarWorkspaces,
    PopoverApiReference,
    PopoverFieldHelp,
    PopoverFilterPanel,
    PopoverColorPicker,
    DropdownPlayground,
    DropdownApiReference,
    DropdownSimple,
    DropdownKebabMenu,
    TabsPlayground,
    TabsApiReference,
    TabsUnderline,
    TabsIconRail,
    TabsShorthand,
    ErrorMessagePlayground,
    ErrorMessageApiReference,
    ErrorMessageServerError,
    ErrorMessageSeveralMessages,
    FormLabelPlayground,
    FormLabelApiReference,
    FormLabelColorField,
    LoadingTextApiReference,
    LoadingTextActivityFeed,
    LoadingTextAutosave,
    KeyboardShortcutPlayground,
    KeyboardShortcutApiReference,
    KeyboardShortcutSearchTrigger,
    KeyboardShortcutPaletteFooter,
    KeyboardShortcutDeleteRow,
    PasswordPlayground,
    PasswordApiReference,
    PasswordSignIn,
    PasswordNewPassword,
    IconApiReference,
    IconLucide,
    IconSpaces,
    IconComponentIcon,
    HoverCardApiReference,
    HoverCardExample,
    HoverCardLinkPreview,
    HoverCardAssignees,
    ScrollAreaApiReference,
    ScrollAreaDefault,
    ScrollAreaWideTable,
    SliderPlayground,
    SliderApiReference,
    SliderRange,
    SliderNegativeValues,
    SliderValueCommit,
    DurationPlayground,
    DurationApiReference,
    DurationRealWorld,
    DurationSlaPolicy,
    TooltipPlayground,
    TooltipApiReference,
    TooltipGroup,
    TooltipShortcut,
    TooltipExample,
    DialogPlayground,
    DialogApiReference,
    DialogShare,
    ContextMenuSimple,
    ContextMenuGroups,
    ContextMenuApiReference,
    SelectPlayground,
    SelectFooter,
    SelectApiReference,
    ComboboxClearable,
    ComboboxCreate,
    ComboboxApiReference,
    FormControlFields,
    FormControlApiReference,
    ...components,
  } satisfies MDXComponents;
}

export const useMDXComponents = getMDXComponents;

declare global {
  type MDXProvidedComponents = ReturnType<typeof getMDXComponents>;
}
