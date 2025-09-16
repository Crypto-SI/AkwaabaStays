import React from 'react';

const EthTokenIcon = (props: React.SVGProps<SVGSVGElement>) => (
    <svg 
        {...props}
        viewBox="0 0 24 24" 
        fill="none" 
        xmlns="http://www.w3.org/2000/svg"
    >
        <circle cx="12" cy="12" r="10" fill="#627EEA" />
        <path d="M12.0225 4.8125L11.9375 6.07545L15.3364 10.3809L12.0225 4.8125Z" fill="white" fillOpacity="0.6"/>
        <path d="M12.0225 4.8125L8.70855 10.3809L11.9375 6.07545L12.0225 4.8125Z" fill="white"/>
        <path d="M12.0225 12.433L11.9688 12.518L15.3475 11.2341L12.0225 12.433Z" fill="white" fillOpacity="0.6"/>
        <path d="M12.0225 12.433L8.70855 11.2341L11.9688 12.518L12.0225 12.433Z" fill="white"/>
        <path d="M12.0225 18.1875V13.3134L15.3475 11.2341L12.0225 18.1875Z" fill="white" fillOpacity="0.6"/>
        <path d="M12.0225 18.1875L8.70855 11.2341L12.0225 13.3134V18.1875Z" fill="white"/>
    </svg>
);

export default EthTokenIcon;
