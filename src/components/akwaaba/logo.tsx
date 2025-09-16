import React from 'react';

type LogoProps = {
  className?: string;
};

const Logo = ({ className }: LogoProps) => {
  return (
    <div className={`flex items-center gap-3 ${className}`}>
      <svg
        width="44"
        height="44"
        viewBox="0 0 44 44"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="shrink-0"
      >
        <circle cx="22" cy="22" r="22" fill="#C19A37" />
        <path
          d="M14.5 28V22.6C14.5 20.3 15.3 18.5 17 17.2C18.7 15.9 20.7 15.2 23 15.2C25.3 15.2 27.3 15.9 29 17.2C30.7 18.5 31.5 20.3 31.5 22.6V28H28.5V22.8C28.5 21.7 28.1 20.8 27.3 20.1C26.5 19.4 25.1 19 23 19C20.9 19 19.5 19.4 18.7 20.1C17.9 20.8 17.5 21.7 17.5 22.8V28H14.5Z"
          fill="#1F4D3A"
        />
      </svg>
      <span className="font-headline text-2xl font-bold text-primary tracking-wide hidden sm:inline">
        Akwaaba Stays
      </span>
    </div>
  );
};

export default Logo;
