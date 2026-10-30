import type { ComponentProps, SVGProps } from 'react';
import { DynamicIcon } from 'lucide-react/dynamic';
import { isEmojiIconString, isLucideIconString, warnUnsupportedIconString } from '@/utils/iconString';
import type { IconComponent, IconProps } from './types';

// Ported from frappe-ui's Icon.vue. lucide-* class names become lucide-react icons.
function isIconComponent(value: unknown): value is IconComponent {
  if (typeof value === 'function') return true;
  return Boolean(value && typeof value === 'object' && '$$typeof' in value);
}

export function Icon({ icon, name, className, style, ...rest }: IconProps) {
  const resolved = icon !== undefined ? icon : name;
  const sourceProp = icon !== undefined ? 'icon' : 'name';
  warnUnsupportedIconString('Icon', sourceProp, resolved);

  if (typeof resolved === 'string' && isLucideIconString(resolved)) {
    const iconName = resolved.slice('lucide-'.length) as ComponentProps<typeof DynamicIcon>['name'];
    return (
      <DynamicIcon
        name={iconName}
        className={className}
        style={style}
        aria-hidden
        fallback={() => null}
      />
    );
  }

  if (typeof resolved === 'string' && isEmojiIconString(resolved)) {
    return (
      <span
        className={['inline-flex items-center justify-center leading-none', className].filter(Boolean).join(' ')}
        style={style}
        aria-hidden
        {...rest}
      >
        {resolved}
      </span>
    );
  }

  if (resolved && isIconComponent(resolved)) {
    const Comp = resolved;
    return <Comp className={className} style={style} aria-hidden {...(rest as SVGProps<SVGSVGElement>)} />;
  }

  return null;
}
