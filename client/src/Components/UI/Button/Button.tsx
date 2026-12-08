import React from 'react';
import clsx from 'clsx';
import { useNavigate } from 'react-router-dom';
import './ButtonStyles.css';

interface ButtonProps {
  innertext?: string;
  // onClick?: (e: React.MouseEvent) => void;
  url?: string;
  varient?: 'primary' | 'secondary' | 'transparent' | null;
  type: 'button';
}
type Props = React.DetailedHTMLProps<
  React.ButtonHTMLAttributes<HTMLButtonElement>,
  HTMLButtonElement
> &
  ButtonProps;

export default function Button(props: Props) {
  const navigateto = useNavigate();
  const handleClick = (e: React.MouseEvent<HTMLElement>) => {
    e.preventDefault();
    if (props.url) {
      navigateto(props.url);
    }
    // props.onClick(e);
  };
  return (
    <button
      {...props}
      onClick={(e) => {
        if (props.url) {
          handleClick(e);
        }
        props.onClick?.(e);
      }}
      className={clsx(
        'buttonDefault ',
        {
          buttonPrimary: props.varient === 'primary',
          buttonSecondary: props.varient === 'secondary',
          buttonTransparent: props.varient === 'transparent',
          'bg-transparent text-slate-800': props.varient === null,
        },
        'hover:bg-[#FF8279] hover:border-white hover:text-white',
        props.className
      )}
      data-innertext={props.innertext}
    >
      {props.children}
    </button>
  );
}

