import { Button, Input, InputProps, Select, SelectProps } from 'antd';
import { TextAreaProps } from 'antd/es/input';
import { Search } from 'lucide-react';
import { ReactNode } from 'react';

import { cn } from '../lib/cn';

type ButtonTone = 'primary' | 'ghost' | 'default' | 'dark';

export function TextInput(props: InputProps) {
  return (
    <Input
      {...props}
      className={cn('!rounded-xl !border-neutral-200 !py-2.5 !px-3 text-sm', props.className)}
    />
  );
}

export function TextArea(props: TextAreaProps) {
  return (
    <Input.TextArea
      autoSize={{ minRows: 4, maxRows: 8 }}
      {...props}
      className={cn('!rounded-xl !border-neutral-200 text-sm !px-3 !py-2.5', props.className)}
    />
  );
}

export function SearchInput(props: InputProps) {
  return (
    <Input
      allowClear
      prefix={<Search size={16} className="text-neutral-400" />}
      {...props}
      className={cn(
        '!rounded-xl !border-neutral-200 !py-2.5 !px-3 text-sm placeholder:text-neutral-400',
        props.className,
      )}
    />
  );
}

export function SelectInput<OptionType extends string | number = string>(
  props: SelectProps<OptionType>,
) {
  return (
    <Select
      {...props}
      className={cn('w-full [&_.ant-select-selector]:!rounded-xl', props.className)}
      popupClassName="rounded-xl"
    />
  );
}

interface ActionButtonProps {
  children: ReactNode;
  tone?: ButtonTone;
  block?: boolean;
  icon?: ReactNode;
  onClick?: () => void;
  htmlType?: 'button' | 'submit';
  className?: string;
  loading?: boolean;
  disabled?: boolean;
}

const toneStyles: Record<ButtonTone, string> = {
  primary: '!bg-brand-blue !border-brand-blue hover:!bg-brand-blue/90 !text-white shadow-sm',
  ghost: '!bg-neutral-50 !border-neutral-200 hover:!border-neutral-300 hover:!text-ink',
  default: '!bg-white !border-neutral-200 hover:!border-neutral-300',
  dark: '!bg-black !border-black !text-white hover:!bg-black/90 shadow-sm',
};

export function ActionButton({
  children,
  tone = 'primary',
  block,
  icon,
  onClick,
  htmlType = 'button',
  className,
  loading,
  disabled,
}: ActionButtonProps) {
  return (
    <Button
      type="primary"
      htmlType={htmlType}
      icon={icon}
      block={block}
      onClick={onClick}
      loading={loading}
      disabled={disabled}
      className={cn(
        '!rounded-xl !px-4 !py-2.5 font-semibold',
        toneStyles[tone],
        block && '!w-full',
        className,
      )}
    >
      {children}
    </Button>
  );
}
