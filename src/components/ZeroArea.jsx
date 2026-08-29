import React from 'react';
import { useImageModal } from '../context/ImageModalContext';

const ZeroArea = () => {
  const { openImage } = useImageModal();

  return (
    <section id="zero-studio" className="w-full bg-[#181818] overflow-hidden">
      
      {/* 1. Header Zero Studio */}
      <div className="w-full bg-[#181818] py-8 sm:py-10 md:py-12 border-b border-neutral-800">
        <div className="max-w-7xl mx-auto px-6 md:px-12 flex flex-col md:flex-row items-center justify-between gap-6 md:gap-10">
          
          {/* Left: Zero Studio Logo */}
          <div className="flex-shrink-0 flex items-center justify-center">
            <img 
              src="/assets/LOGOS e ICONS/LOGO ZERO STUDIO.png" 
              alt="Zero Studio Logo" 
              className="h-20 sm:h-24 md:h-28 lg:h-32 w-auto object-contain drop-shadow-xl"
            />
          </div>

          {/* Right: Zero Studio Header Artifacts */}
          <div className="flex-shrink-0 flex items-center justify-center">
            <img 
              src="/assets/Zero Studio/zero studio header.png" 
              alt="Zero Studio Header" 
              onClick={() => openImage('/assets/Zero Studio/zero studio header.png', 'Zero Studio Header')}
              className="h-16 sm:h-20 md:h-24 lg:h-28 w-auto object-contain drop-shadow-md cursor-pointer hover:scale-105 transition-transform"
            />
          </div>

        </div>
      </div>

      {/* 2. VOID Guns Banner Section */}
      <div className="w-full bg-[#333333] py-10 px-6 md:px-12 lg:px-16 text-white">
        <div className="max-w-7xl mx-auto">
          
          {/* Title */}
          <h2 className="text-3xl md:text-5xl font-extrabold tracking-tight text-white mb-6 font-sans">
            VOID Guns
          </h2>

          {/* Grid Layout: 3 Columns (Banner | Media Grid | Guns Column) */}
          <div className="flex flex-col lg:flex-row items-stretch gap-4 lg:gap-5">
            
            {/* Column 1: Main Banner (VoidGuns 2.png) */}
            <div className="w-full lg:w-[47%] flex flex-col justify-center">
              <img 
                src="/assets/Zero Studio/Void Guns/VoidGuns 2.png" 
                alt="VOID Guns Unlimited" 
                onClick={() => openImage('/assets/Zero Studio/Void Guns/VoidGuns 2.png', 'VOID Guns Unlimited')}
                className="w-full h-auto object-cover shadow-lg rounded-sm cursor-pointer hover:scale-[1.01] transition-transform"
              />
            </div>

            {/* Column 2: Media Grid (gun poses top + guns in game bottom) */}
            <div className="w-full lg:w-[38%] flex flex-col justify-between gap-3 md:gap-4">
              <div className="w-full">
                <img 
                  src="/assets/Zero Studio/Void Guns/guns in game.png" 
                  alt="Gun Poses Showcase" 
                  onClick={() => openImage('/assets/Zero Studio/Void Guns/guns in game.png', 'Gun Poses Showcase')}
                  className="w-full h-auto object-cover shadow-md rounded-sm cursor-pointer hover:scale-[1.01] transition-transform"
                />
              </div>
              <div className="w-full">
                <img 
                  src="/assets/Zero Studio/Void Guns/gun poses.png" 
                  alt="Guns In Game First Person" 
                  onClick={() => openImage('/assets/Zero Studio/Void Guns/gun poses.png', 'Guns In Game First Person')}
                  className="w-full h-auto object-cover shadow-md rounded-sm cursor-pointer hover:scale-[1.01] transition-transform"
                />
              </div>
            </div>

            {/* Column 3: Transparent Gun & Ammo Column */}
            <div className="w-full lg:w-[15%] flex flex-col justify-between items-center py-1">
              
              {/* Guns Stack */}
              <div className="flex flex-col items-center justify-between w-full h-full gap-2">
                <div className="w-full flex items-center justify-center h-14 md:h-16">
                  <img 
                    src="/assets/Zero Studio/Void Guns/ak47.png" 
                    alt="AK-47" 
                    onClick={() => openImage('/assets/Zero Studio/Void Guns/ak47.png', 'AK-47')}
                    className="max-w-full max-h-full object-contain drop-shadow-md cursor-pointer transition-transform hover:scale-110"
                  />
                </div>

                <div className="w-full flex items-center justify-center h-14 md:h-16">
                  <img 
                    src="/assets/Zero Studio/Void Guns/m4a1.png" 
                    alt="M4A1" 
                    onClick={() => openImage('/assets/Zero Studio/Void Guns/m4a1.png', 'M4A1')}
                    className="max-w-full max-h-full object-contain drop-shadow-md cursor-pointer transition-transform hover:scale-110"
                  />
                </div>

                <div className="w-full flex items-center justify-center h-14 md:h-16">
                  <img 
                    src="/assets/Zero Studio/Void Guns/awm.png" 
                    alt="AWM Sniper" 
                    onClick={() => openImage('/assets/Zero Studio/Void Guns/awm.png', 'AWM Sniper')}
                    className="max-w-full max-h-full object-contain drop-shadow-md cursor-pointer transition-transform hover:scale-110"
                  />
                </div>

                <div className="w-full flex items-center justify-center h-12 md:h-14">
                  <img 
                    src="/assets/Zero Studio/Void Guns/glock.png" 
                    alt="Glock" 
                    onClick={() => openImage('/assets/Zero Studio/Void Guns/glock.png', 'Glock')}
                    className="max-w-[70%] max-h-full object-contain drop-shadow-md cursor-pointer transition-transform hover:scale-110"
                  />
                </div>

                {/* Ammo Clips Row */}
                <div className="flex items-end justify-between w-full pt-1 gap-1">
                  <img 
                    src="/assets/Zero Studio/Void Guns/ak pent.png" 
                    alt="AK Magazine" 
                    onClick={() => openImage('/assets/Zero Studio/Void Guns/ak pent.png', 'AK Magazine')}
                    className="h-9 md:h-11 w-auto object-contain drop-shadow cursor-pointer hover:scale-110 transition-transform"
                  />
                  <img 
                    src="/assets/Zero Studio/Void Guns/m4a1 pent.png" 
                    alt="M4A1 Magazine" 
                    onClick={() => openImage('/assets/Zero Studio/Void Guns/m4a1 pent.png', 'M4A1 Magazine')}
                    className="h-9 md:h-11 w-auto object-contain drop-shadow cursor-pointer hover:scale-110 transition-transform"
                  />
                  <img 
                    src="/assets/Zero Studio/Void Guns/awm pent.png" 
                    alt="AWM Magazine" 
                    onClick={() => openImage('/assets/Zero Studio/Void Guns/awm pent.png', 'AWM Magazine')}
                    className="h-9 md:h-11 w-auto object-contain drop-shadow cursor-pointer hover:scale-110 transition-transform"
                  />
                  <img 
                    src="/assets/Zero Studio/Void Guns/9mm pent.png" 
                    alt="9mm Magazine" 
                    onClick={() => openImage('/assets/Zero Studio/Void Guns/9mm pent.png', '9mm Magazine')}
                    className="h-9 md:h-11 w-auto object-contain drop-shadow cursor-pointer hover:scale-110 transition-transform"
                  />
                </div>
              </div>

            </div>

          </div>

        </div>
      </div>

      {/* 3. Seven Deadly Sins Section */}
      <div className="w-full bg-[#181818] pt-8 pb-10 sm:pt-10 sm:pb-12 md:pt-12 md:pb-14 border-t border-neutral-800/80 relative overflow-hidden">
        
        {/* Section Header */}
        <div className="max-w-7xl mx-auto px-6 md:px-12 mb-4 sm:mb-6">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-rajdhani font-bold tracking-wide text-white drop-shadow-sm">
            Seven Deadly Sins
          </h2>
        </div>

        {/* Banner with stripe and overlapping elements */}
        <div className="relative w-full py-4 sm:py-6 md:py-8 flex items-center">
          {/* Horizontal stripe passing behind the showcase */}
          <div className="absolute inset-x-0 top-1/2 -translate-y-1/2 h-28 sm:h-36 md:h-48 lg:h-56 bg-[#333333] z-0" />

          {/* Foreground Content */}
          <div className="max-w-7xl mx-auto px-6 md:px-12 w-full relative z-10">
            <div className="flex flex-col lg:flex-row items-center justify-between gap-6 lg:gap-8">
              
              {/* Left Column: 7 Sacred Treasures Weapons */}
              <div className="w-full lg:w-[48%] flex items-center justify-center">
                <img 
                  src="/assets/Zero Studio/Seven Deadly Sins/sevendeadlysins weapons.png" 
                  alt="Seven Deadly Sins Sacred Treasures" 
                  onClick={() => openImage('/assets/Zero Studio/Seven Deadly Sins/sevendeadlysins weapons.png', 'Seven Deadly Sins Sacred Treasures')}
                  className="w-full h-auto object-contain max-h-[300px] sm:max-h-[380px] md:max-h-[460px] drop-shadow-2xl cursor-pointer transition-transform duration-300 hover:scale-[1.02]"
                />
              </div>

              {/* Right Column: In-Game Arena Showcase */}
              <div className="w-full lg:w-[50%] flex items-center justify-center">
                <div className="w-full overflow-hidden shadow-2xl rounded-sm">
                  <img 
                    src="/assets/Zero Studio/Seven Deadly Sins/seven deadly sins banner.png" 
                    alt="Seven Deadly Sins Minecraft In-Game Showcase" 
                    onClick={() => openImage('/assets/Zero Studio/Seven Deadly Sins/seven deadly sins banner.png', 'Seven Deadly Sins Minecraft In-Game Showcase')}
                    className="w-full h-auto object-cover cursor-pointer transition-transform duration-500 hover:scale-[1.02]"
                  />
                </div>
              </div>

            </div>
          </div>
        </div>

      </div>

      {/* 4. Mage Madness Section */}
      <div className="w-full bg-[#333333] py-10 px-6 md:px-12 lg:px-16 text-white border-t border-neutral-800/80">
        <div className="max-w-7xl mx-auto">
          
          {/* Section Title */}
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-rajdhani font-bold tracking-wide text-white mb-6 md:mb-8 drop-shadow-sm">
            Mage Madness
          </h2>

          {/* Grid Layout: Screenshot (Left) & Weapons Showcase (Right) */}
          <div className="flex flex-col lg:flex-row items-center justify-between gap-6 lg:gap-10">
            
            {/* Left: In-Game Showcase Screenshot */}
            <div className="w-full lg:w-[52%] flex items-center justify-center">
              <div className="w-full overflow-hidden shadow-2xl rounded-sm">
                <img 
                  src="/assets/Zero Studio/Mage Madness/image mage madness.png" 
                  alt="Mage Madness Minecraft In-Game Showcase" 
                  onClick={() => openImage('/assets/Zero Studio/Mage Madness/image mage madness.png', 'Mage Madness Minecraft In-Game Showcase')}
                  className="w-full h-auto object-cover cursor-pointer transition-transform duration-500 hover:scale-[1.02]"
                />
              </div>
            </div>

            {/* Right: Mage Weapons Showcase (Staffs & Daggers) */}
            <div className="w-full lg:w-[45%] flex items-center justify-center">
              <img 
                src="/assets/Zero Studio/Mage Madness/mage weapons.png" 
                alt="Mage Madness Magical Staffs and Daggers" 
                onClick={() => openImage('/assets/Zero Studio/Mage Madness/mage weapons.png', 'Mage Madness Magical Staffs and Daggers')}
                className="w-full h-auto object-contain max-h-[360px] md:max-h-[440px] drop-shadow-2xl cursor-pointer transition-transform duration-300 hover:scale-[1.02]"
              />
            </div>

          </div>

        </div>
      </div>

    </section>
  );
};

export default ZeroArea;
