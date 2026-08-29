import React from 'react';

const socialLinks = [
  {
    name: 'Void Models',
    url: 'https://discord.com/users/571202792866447361',
    icon: '/assets/LOGOS e ICONS/ICON DISCORD.png',
    textColor: 'text-[#5865f2] hover:text-[#7289da]',
  },
  {
    name: 'Magnaverse',
    url: 'https://discord.com/invite/d7RGbqRFZm',
    icon: '/assets/LOGOS e ICONS/ICON MAGNAVERSE.png',
    textColor: 'text-[#f59e0b] hover:text-[#fbbf24]',
  },
  {
    name: 'Zero Studio',
    url: 'https://www.youtube.com/@ZeroStudio-Brasil',
    icon: '/assets/LOGOS e ICONS/ICON ZERO STUDIO.png',
    textColor: 'text-[#ee5a1c] hover:text-[#f06e36]',
  },
  {
    name: 'Built by Bit',
    url: 'https://builtbybit.com/creators/arlan-void.587512/',
    icon: '/assets/LOGOS e ICONS/ICON BUILT BY BIT.png',
    textColor: 'text-[#38bdf8] hover:text-[#7dd3fc]',
  },
];

const Footer = () => {
  return (
    <footer id="footer" className="bg-[#121214] py-16 px-6 border-t border-neutral-900 text-white relative">
      <div className="max-w-6xl mx-auto flex flex-col items-center justify-center">
        
        {/* Main Flex Row with Left Logo, Vertical Gold Divider, Right Links */}
        <div className="flex flex-col md:flex-row items-center justify-center gap-8 md:gap-12 mb-12">
          
          {/* Left: VOID MODELS Logo */}
          <div className="flex items-center justify-center">
            <img 
              src="/assets/LOGOS e ICONS/VOID MODELS.png" 
              alt="VOID MODELS" 
              className="h-16 md:h-24 w-auto object-contain drop-shadow-xl"
            />
          </div>

          {/* Vertical Gold Line Divider */}
          <div className="hidden md:block h-28 w-0 border-l-2 border-amber-500" />
          <div className="md:hidden w-36 h-0 border-t-2 border-amber-500" />

          {/* Right: External Links */}
          <div className="flex flex-col gap-4">
            {socialLinks.map((link) => (
              <a
                key={link.name}
                href={link.url}
                target="_blank"
                rel="noopener noreferrer"
                className={`flex items-center gap-3.5 text-lg font-semibold tracking-wide transition-all transform hover:translate-x-1.5 focus:outline-none ${link.textColor}`}
              >
                <img 
                  src={link.icon} 
                  alt="" 
                  className="h-6 w-6 object-contain drop-shadow" 
                />
                <span>{link.name}</span>
              </a>
            ))}
          </div>

        </div>

        {/* Bottom Center: by Arlan VOID */}
        <div className="text-center text-xs text-neutral-400 font-mono tracking-wider">
          by Arlan VOID
        </div>

      </div>
    </footer>
  );
};

export default Footer;
