import React from 'react';

const ChaletTokenIcon = (props: React.SVGProps<SVGSVGElement>) => (
  <svg
    {...props}
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1"
  >
    <circle cx="12" cy="12" r="10" fill="#1F4D3A" stroke="none" />
    <path
      d="M12 5L4 10H6V18H18V10H20L12 5Z"
      stroke="#F2E7D5"
      strokeWidth="1.5"
      fill="#C19A37"
    />
    <path d="M10 18V14H14V18" stroke="#F2E7D5" strokeWidth="1.5" />
  </svg>
);

export default ChaletTokenIcon;
