import React from 'react';
import { useImageModal } from '../context/ImageModalContext';

const MagnaArea = () => {
  const { openImage } = useImageModal();

  return (
    <section id="magnaverse" className="w-full overflow-hidden">
      
      {/* 1. Header Section (Light Grey) */}
      <div className="w-full bg-[#d9d9d9] py-8 sm:py-10 md:py-12 border-b border-neutral-300">
        <div className="max-w-7xl mx-auto px-6 md:px-12 flex flex-col md:flex-row items-center justify-between gap-6 md:gap-10">
          {/* Left: Magnaverse Logo */}
          <div className="flex-shrink-0 flex items-center justify-center">
            <img 
              src="/assets/LOGOS e ICONS/ICON MAGNAVERSE.png" 
              alt="Magnaverse Logo" 
              className="h-20 sm:h-24 md:h-28 lg:h-32 w-auto object-contain drop-shadow-md"
            />
          </div>

          {/* Right: Golden Crown, Rings, Sword & Staff */}
          <div className="flex-shrink-0 flex items-center justify-center">
            <img 
              src="/assets/Magnaverse/magna header.png" 
              alt="Magnaverse Royal Artifacts" 
              onClick={() => openImage('/assets/Magnaverse/magna header.png', 'Magnaverse Royal Artifacts')}
              className="h-16 sm:h-20 md:h-24 lg:h-28 w-auto object-contain drop-shadow-md cursor-pointer hover:scale-105 transition-transform"
            />
          </div>
        </div>
      </div>

      {/* 2. Armors Section (Warm Tan/Beige) */}
      <div className="w-full bg-[#d5ba8e] py-3 sm:py-4 md:py-5 text-neutral-900">
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          <div className="flex flex-col lg:flex-row lg:items-stretch justify-between gap-4 lg:gap-8">
            
            {/* Left: full screenshot — this is the only height source */}
            <div className="w-full lg:w-[58%] overflow-hidden shadow-xl rounded-sm shrink-0">
              <img 
                src="/assets/Magnaverse/armaduras.png" 
                alt="Magnaverse Armors in Castle Showcase" 
                onClick={() => openImage('/assets/Magnaverse/armaduras.png', 'Magnaverse Armors in Castle Showcase')}
                className="block w-full h-auto cursor-pointer transition-transform duration-500 hover:scale-[1.01]"
              />
            </div>

            {/* Right: grid is taken out of flow so it cannot stretch the tab */}
            <div className="relative w-full lg:w-[38%]">
              <img 
                src="/assets/Magnaverse/armors group magna.png" 
                alt="Magnaverse 6 Armor Sets Collection" 
                onClick={() => openImage('/assets/Magnaverse/armors group magna.png', 'Magnaverse 6 Armor Sets Collection')}
                className="w-full h-auto object-contain drop-shadow-2xl cursor-pointer transition-transform duration-300 hover:scale-[1.02] lg:absolute lg:inset-0 lg:m-auto lg:max-h-full lg:max-w-full lg:w-auto lg:h-full"
              />
            </div>

          </div>
        </div>
      </div>

      {/* 3. Swords Section (Light Grey with Tan Accent Stripe) */}
      <div className="w-full bg-[#dadada] py-10 sm:py-14 md:py-16 relative overflow-hidden text-neutral-900">
        
        {/* Accent Tan Horizontal Band */}
        <div className="absolute inset-x-0 top-1/2 -translate-y-1/2 h-24 sm:h-32 md:h-40 lg:h-44 bg-[#d5ba8e] z-0" />

        {/* Content */}
        <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
          <div className="flex flex-col lg:flex-row items-center justify-between gap-8 lg:gap-12">
            
            {/* Left: 8 Melee Swords Showcase */}
            <div className="w-full lg:w-[48%] flex items-center justify-center py-2">
              <img 
                src="/assets/Magnaverse/swords group magna.png" 
                alt="Magnaverse 8 Melee Weapons Collection" 
                onClick={() => openImage('/assets/Magnaverse/swords group magna.png', 'Magnaverse 8 Melee Weapons Collection')}
                className="w-full h-auto object-contain max-h-[340px] sm:max-h-[400px] md:max-h-[460px] drop-shadow-2xl cursor-pointer transition-transform duration-300 hover:scale-[1.02]"
              />
            </div>

            {/* Right: In-Game Dungeon Showcase */}
            <div className="w-full lg:w-[50%] flex items-center justify-center py-2">
              <div className="w-full overflow-hidden shadow-2xl rounded-sm">
                <img 
                  src="/assets/Magnaverse/melee in game.png" 
                  alt="Magnaverse Melee Combat in Dungeon" 
                  onClick={() => openImage('/assets/Magnaverse/melee in game.png', 'Magnaverse Melee Combat in Dungeon')}
                  className="w-full h-auto object-cover cursor-pointer transition-transform duration-500 hover:scale-[1.02]"
                />
              </div>
            </div>

          </div>
        </div>
      </div>

      {/* 4. Miscellaneous Items Section (Warm Tan/Beige) */}
      <div className="w-full bg-[#d5ba8e] py-10 sm:py-14 md:py-16">
        <div className="max-w-7xl mx-auto px-6 md:px-12 flex items-center justify-center">
          <img 
            src="/assets/Magnaverse/misc group magna.png" 
            alt="Magnaverse Miscellaneous Artifacts, Scrolls, Staves, Bows & Coins" 
            onClick={() => openImage('/assets/Magnaverse/misc group magna.png', 'Magnaverse Miscellaneous Artifacts, Scrolls, Staves, Bows & Coins')}
            className="w-full h-auto object-contain max-h-[420px] md:max-h-[500px] drop-shadow-2xl cursor-pointer transition-transform duration-300 hover:scale-[1.01]"
          />
        </div>
      </div>

      {/* 5. 3 Kits Section: Fire, Dragon, Dwarf */}
      <div className="w-full bg-[#dadada] py-3 sm:py-4 md:py-5 text-neutral-900 overflow-hidden">
        <div className="max-w-7xl mx-auto px-6 md:px-12 relative">
          <div className="flex flex-col lg:flex-row lg:items-stretch justify-between gap-4 lg:gap-8">

            {/* Left: full in-game screenshot — sets the tab height */}
            <div className="w-full lg:w-[56%] overflow-hidden shadow-xl rounded-sm shrink-0 relative z-10">
              <img
                src="/assets/Magnaverse/kit in game.png"
                alt="Magnaverse 3 Kits In-Game Showcase"
                onClick={() => openImage('/assets/Magnaverse/kit in game.png', 'Magnaverse 3 Kits In-Game Showcase')}
                className="block w-full h-auto cursor-pointer transition-transform duration-500 hover:scale-[1.01]"
              />
            </div>

            {/* Right: 3 kit rows scaled to the screenshot height */}
            <div className="relative w-full lg:w-[40%]">
              <div className="flex flex-col justify-evenly gap-2 lg:absolute lg:inset-0 lg:gap-0 z-10">
                <div className="w-full flex items-center">
                  <img
                    src="/assets/Magnaverse/fire group magna.png"
                    alt="Magnaverse Fire Armor Kit"
                    onClick={() => openImage('/assets/Magnaverse/fire group magna.png', 'Magnaverse Fire Armor Kit')}
                    className="w-full h-auto max-h-full object-contain drop-shadow-md cursor-pointer transition-transform duration-300 hover:scale-[1.02]"
                  />
                </div>
                <div className="w-full flex items-center">
                  <img
                    src="/assets/Magnaverse/dragon group magna.png"
                    alt="Magnaverse Dragon Armor Kit"
                    onClick={() => openImage('/assets/Magnaverse/dragon group magna.png', 'Magnaverse Dragon Armor Kit')}
                    className="w-full h-auto max-h-full object-contain drop-shadow-md cursor-pointer transition-transform duration-300 hover:scale-[1.02]"
                  />
                </div>
                <div className="w-full flex items-center">
                  <img
                    src="/assets/Magnaverse/dwarf group magna.png"
                    alt="Magnaverse Dwarf Armor Kit"
                    onClick={() => openImage('/assets/Magnaverse/dwarf group magna.png', 'Magnaverse Dwarf Armor Kit')}
                    className="w-full h-auto max-h-full object-contain drop-shadow-md cursor-pointer transition-transform duration-300 hover:scale-[1.02]"
                  />
                </div>
              </div>
            </div>
          </div>

          {/* 
            =============================================================================
            ⬇️ AQUI! AJUSTE O POSICIONAMENTO VERTICAL DAS FAIXAS (LARANJA, DOURADA E CINZA) ⬇️
            
            COMO USAR: 
            Para mover para baixo: mude para translate-y-[10px], translate-y-[25px], etc.
            Para mover para cima: adicione um sinal de menos ANTES do translate, 
                                  ex: -translate-y-[15px], -translate-y-[30px], etc.
            =============================================================================
          */}
          <div
            className="hidden lg:flex flex-col justify-evenly pointer-events-none absolute inset-0 z-0"
            aria-hidden="true"
          >
            {/* Faixa Laranja (Topo) */}
            <div className="h-10 md:h-12 w-screen relative left-1/2 -translate-x-1/2 ml-[350px] -translate-y-[16px] bg-[#e0b48a]" />
            
            {/* Faixa Dourada (Meio) */}
            <div className="h-10 md:h-12 w-screen relative left-1/2 -translate-x-1/2 ml-[350px] -translate-y-[2px] bg-[#d5ba8e]" />
            
            {/* Faixa Cinza (Base) */}
            <div className="h-10 md:h-12 w-screen relative left-1/2 -translate-x-1/2 ml-[350px] translate-y-[18px] bg-[#b4b4b4]" />
          </div>
          {/* ============================================================================= */}

        </div>
      </div>

      {/* 6. The Void Order Section (Deep Void Purple) */}
      <div className="w-full bg-[#351b33] py-12 sm:py-16 md:py-20 text-white relative overflow-hidden">
        
        {/* Lighter Purple Accent Horizontal Band */}
        <div className="absolute inset-x-0 top-[55%] -translate-y-1/2 h-36 sm:h-44 md:h-56 lg:h-64 bg-[#441e41] z-0" />

        {/* Section Content */}
        <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10 flex flex-col items-center">
          
          {/* Header: THE VOID ORDER */}
          <div className="flex items-center justify-center gap-3 sm:gap-4 mb-6 sm:mb-8">
            <h2 className="text-2xl sm:text-3xl md:text-5xl font-light tracking-[0.25em] sm:tracking-[0.35em] uppercase text-white drop-shadow font-sans">
              THE VOID ORDER
            </h2>
            <img 
              src="/assets/Magnaverse/the void order/you_died 2.png" 
              alt="Void Order Emblem" 
              className="h-8 sm:h-10 md:h-12 w-auto object-contain drop-shadow-lg"
            />
          </div>

          {/* Void Order Composite Showcase */}
          <div className="w-full flex items-center justify-center pt-2">
            <img 
              src="/assets/Magnaverse/the void order/Void Order group.png" 
              alt="The Void Order Warriors, Boss Statue and Armors" 
              onClick={() => openImage('/assets/Magnaverse/the void order/Void Order group.png', 'The Void Order Warriors, Boss Statue and Armors')}
              className="w-full h-auto object-contain max-h-[460px] md:max-h-[540px] drop-shadow-2xl cursor-pointer transition-transform duration-500 hover:scale-[1.01]"
            />
          </div>

        </div>
      </div>

    </section>
  );
};

export default MagnaArea;