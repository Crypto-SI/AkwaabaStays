import React from 'react';

const UsdcTokenIcon = (props: React.SVGProps<SVGSVGElement>) => (
    <svg 
        {...props}
        viewBox="0 0 24 24" 
        fill="none" 
        xmlns="http://www.w3.org/2000/svg"
    >
        <circle cx="12" cy="12" r="10" fill="#2775CA"/>
        <path d="M12.5623 7.25H9.74983V8.8125H12.5623C13.4061 8.8125 14.0936 9.5 14.0936 10.3438V13.6562C14.0936 14.5 13.4061 15.1875 12.5623 15.1875H9.74983V16.75H12.5623C14.2811 16.75 15.6561 15.375 15.6561 13.6562V10.3438C15.6561 8.625 14.2811 7.25 12.5623 7.25Z" fill="white"/>
        <path d="M11.5312 9.4375H8.18742V14.5625H11.5312V13H9.74992V11.1875H11.3437V9.4375H11.5312Z" fill="white"/>
    </svg>
);

export default UsdcTokenIcon;
