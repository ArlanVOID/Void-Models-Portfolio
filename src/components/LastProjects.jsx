import React from 'react';
import { useImageModal } from '../context/ImageModalContext';

const projects = [
  { id: 'everwake', image: '/assets/Last Projects/EverWake.png', alt: 'EverWake Sci-fi Guns Pack' },
  { id: 'neon-runner', image: '/assets/Last Projects/Neon Runner.png', alt: 'Neon Runner Weapons' },
  { id: 'italy-force', image: '/assets/Last Projects/Italy Force.png', alt: 'Italy Force Guns' },
  { id: 'napoleonic-guns', image: '/assets/Last Projects/Napoleonic WG.png', alt: 'Napoleonic War Guns' },
  { id: 'napoleonic-weapons', image: '/assets/Last Projects/Napoleonic WW.png', alt: 'Napoleonic War Weapons' },
  { id: 'prison-pack', image: '/assets/Last Projects/Prison Pack.png', alt: 'Prison Pack' },
  { id: 'fantasy-weapons', image: '/assets/Last Projects/Fantasy Weapons.png', alt: 'Fantasy Weapons and Tools' },
  { id: 'civilization-armor', image: '/assets/Last Projects/Civilization Armor.png', alt: 'Civilization Armor' },
  { id: 'sams-citizens', image: '/assets/Last Projects/Sam Citizens.png', alt: "Sam's Citizens and Props" },
  { id: 'the-werewolf', image: '/assets/Last Projects/The Werewolf.png', alt: 'The Werewolf' },
  { id: 'infinity-thanos', image: '/assets/Last Projects/Infinity Thanos.png', alt: 'Infinity Thanos' },
  { id: 'santoryu-zoro', image: '/assets/Last Projects/Zoro.png', alt: 'Santoryu Zoro' },
  { id: 'rpg-battle-kit', image: '/assets/Last Projects/RPG BK.png', alt: 'RPG Battle Kit' },
  { id: 'infinity-warrior', image: '/assets/Last Projects/Infinity Warrior.png', alt: 'Infinity Warrior' },
  { id: 'thors-battle-pack', image: '/assets/Last Projects/Thor BP.png', alt: "Thor's Battle Pack" },
];

const LastProjects = () => {
  const { openImage } = useImageModal();

  return (
    <section id="last-projects" className="py-24 bg-[#1c1b18] border-y border-amber-500/30 relative text-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">

        {/* Title */}
        <h2 className="text-3xl md:text-5xl font-sans text-center text-white mb-14 tracking-tight">
          Last Projects
        </h2>

        {/* 3-column grid, images only */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((project) => (
            <div
              key={project.id}
              onClick={() => openImage(project.image, project.alt)}
              className="overflow-hidden rounded-xl group hover:scale-[1.02] transition-transform duration-300 cursor-pointer shadow-lg hover:shadow-amber-500/10"
            >
              <img
                src={project.image}
                alt={project.alt}
                className="w-full h-auto object-cover group-hover:opacity-95 transition-opacity"
                loading="lazy"
              />
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default LastProjects;
