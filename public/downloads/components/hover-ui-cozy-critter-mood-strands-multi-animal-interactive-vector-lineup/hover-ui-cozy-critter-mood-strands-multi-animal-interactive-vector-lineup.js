/**
     * 6 Mood Definitions (Colors, Hand-drawn Legend Faces, Critter Expressions & Sakuga FX)
     */
    const MOODS = {
      happy: {
        key: 'happy',
        label: 'Happy',
        fill: '#E27D78',
        shade: '#C85E59',
        textColor: '#D96B66',
        legendFaceSVG: `
          <path d="M 8 13 Q 12 17.5 16 13" fill="none" stroke="#2A2321" stroke-width="2.2" stroke-linecap="round" />
          <path d="M 26 13 Q 30 17.5 34 13" fill="none" stroke="#2A2321" stroke-width="2.2" stroke-linecap="round" />
          <circle cx="21" cy="17" r="1.4" fill="#2A2321" />
          <path d="M 16.5 19.5 Q 18.8 22.5 21 19.5 Q 23.2 22.5 25.5 19.5" fill="none" stroke="#2A2321" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" />
        `,
        getFaceSVG: (faceY = -30, species = 'cats') => `
          <g transform="translate(0, ${faceY})">
            <!-- Closed downward curved joyful eyes -->
            <path d="M -20 -3 Q -15 2.5 -10 -3" fill="none" stroke="#2A2321" stroke-width="2.8" stroke-linecap="round" />
            <path d="M 10 -3 Q 15 2.5 20 -3" fill="none" stroke="#2A2321" stroke-width="2.8" stroke-linecap="round" />
            <!-- Nose & cute 'w' smile -->
            <ellipse cx="0" cy="2.5" rx="2.2" ry="1.6" fill="#2A2321" />
            <path d="M -7 6 Q -3.5 10.5 0 6 Q 3.5 10.5 7 6" fill="none" stroke="#2A2321" stroke-width="2.7" stroke-linecap="round" stroke-linejoin="round" />
            ${getCheekAccentSVG(species)}
          </g>
        `,
        getFxSVG: (topY = -76) => `
          <g transform="translate(0, ${topY})">
            <circle cx="0" cy="-6" r="4.2" fill="#F4A29E" stroke="#2A2321" stroke-width="2" />
            <circle cx="5.7" cy="-1.8" r="4.2" fill="#F4A29E" stroke="#2A2321" stroke-width="2" />
            <circle cx="3.5" cy="4.8" r="4.2" fill="#F4A29E" stroke="#2A2321" stroke-width="2" />
            <circle cx="-3.5" cy="4.8" r="4.2" fill="#F4A29E" stroke="#2A2321" stroke-width="2" />
            <circle cx="-5.7" cy="-1.8" r="4.2" fill="#F4A29E" stroke="#2A2321" stroke-width="2" />
            <circle cx="0" cy="0" r="2.6" fill="#FFFDF9" stroke="#2A2321" stroke-width="1.8" />
          </g>
        `
      },
      soso: {
        key: 'soso',
        label: 'So So',
        fill: '#B4C98C',
        shade: '#96B06B',
        textColor: '#8CA85C',
        legendFaceSVG: `
          <path d="M 8 11.5 L 15 11.5 M 27 11.5 L 34 11.5" stroke="#2A2321" stroke-width="1.9" stroke-linecap="round" />
          <path d="M 8 15 L 15.5 15 M 26.5 15 L 34 15" stroke="#2A2321" stroke-width="2.3" stroke-linecap="round" />
          <circle cx="21" cy="17.5" r="1.4" fill="#2A2321" />
          <path d="M 17 20 Q 19 22.5 21 20 Q 23 22.5 25 20" fill="none" stroke="#2A2321" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" />
        `,
        getFaceSVG: (faceY = -30, species = 'cats') => `
          <g transform="translate(0, ${faceY})">
            <!-- Subtle short brows & flat horizontal eyes (- -) -->
            <path d="M -18.5 -7.5 L -11 -7.5 M 11 -7.5 L 18.5 -7.5" stroke="#2A2321" stroke-width="2.2" stroke-linecap="round" />
            <path d="M -20 -2.5 L -10 -2.5 M 10 -2.5 L 20 -2.5" stroke="#2A2321" stroke-width="2.8" stroke-linecap="round" />
            <!-- Nose & calm 'w' mouth -->
            <ellipse cx="0" cy="2.5" rx="2.1" ry="1.5" fill="#2A2321" />
            <path d="M -6.5 6 Q -3.2 10 0 6 Q 3.2 10 6.5 6" fill="none" stroke="#2A2321" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" />
            ${getCheekAccentSVG(species)}
          </g>
        `,
        getFxSVG: (topY = -74) => `
          <g transform="translate(-25, ${topY}) rotate(-18)">
            <path d="M 0 -5 C 5 -5, 7 0, 0 6 C -7 0, -5 -5, 0 -5 Z" fill="#F4A29E" stroke="#2A2321" stroke-width="1.9" stroke-linejoin="round" />
          </g>
        `
      },
      excited: {
        key: 'excited',
        label: 'Excited',
        fill: '#F5B951',
        shade: '#E09D2D',
        textColor: '#D99826',
        legendFaceSVG: `
          <circle cx="12" cy="13.5" r="2.2" fill="#2A2321" />
          <circle cx="30" cy="13.5" r="2.2" fill="#2A2321" />
          <circle cx="21" cy="16" r="1.4" fill="#2A2321" />
          <path d="M 16 18 C 16 24.5, 26 24.5, 26 18 Z" fill="#F4A29E" stroke="#2A2321" stroke-width="2" stroke-linejoin="round" />
        `,
        getFaceSVG: (faceY = -30, species = 'cats') => `
          <g transform="translate(0, ${faceY})">
            <!-- Joyful dot eyes -->
            <circle cx="-14.5" cy="-3" r="3.1" fill="#2A2321" />
            <circle cx="14.5" cy="-3" r="3.1" fill="#2A2321" />
            <!-- Nose & open laughing mouth with pink tongue -->
            <ellipse cx="0" cy="2" rx="2.2" ry="1.6" fill="#2A2321" />
            <path d="M -7.5 5 C -7.5 14.5, 7.5 14.5, 7.5 5 Z" fill="#E27D78" stroke="#2A2321" stroke-width="2.5" stroke-linejoin="round" />
            ${getCheekAccentSVG(species)}
          </g>
        `,
        getFxSVG: (topY = -76) => `
          <g transform="translate(0, ${topY})">
            <circle cx="-8" cy="-4" r="3.2" fill="#F5B951" stroke="#2A2321" stroke-width="1.8" />
            <circle cx="6" cy="-12" r="4.4" fill="#F5B951" stroke="#2A2321" stroke-width="1.8" />
            <circle cx="13" cy="-2" r="2.4" fill="#F5B951" stroke="#2A2321" stroke-width="1.6" />
          </g>
        `
      },
      sad: {
        key: 'sad',
        label: 'Sad',
        fill: '#A29EC9',
        shade: '#837EB0',
        textColor: '#817CB0',
        legendFaceSVG: `
          <path d="M 8 12.5 L 15 10.5 M 27 10.5 L 34 12.5" stroke="#2A2321" stroke-width="2" stroke-linecap="round" />
          <circle cx="12" cy="15" r="1.9" fill="#2A2321" />
          <circle cx="30" cy="15" r="1.9" fill="#2A2321" />
          <path d="M 16.5 21.5 Q 21 18.5 25.5 21.5" fill="none" stroke="#2A2321" stroke-width="2.1" stroke-linecap="round" />
        `,
        getFaceSVG: (faceY = -30, species = 'cats') => `
          <g transform="translate(0, ${faceY})">
            <!-- Worried slanted eyebrows -->
            <path d="M -20.5 -8 L -11 -11.5 M 11 -11.5 L 20.5 -8" stroke="#2A2321" stroke-width="2.5" stroke-linecap="round" />
            <!-- Droopy sad eyes -->
            <circle cx="-14.5" cy="-2.5" r="2.7" fill="#2A2321" />
            <circle cx="14.5" cy="-2.5" r="2.7" fill="#2A2321" />
            <!-- Nose & downturned frown -->
            <ellipse cx="0" cy="3" rx="2.1" ry="1.5" fill="#2A2321" />
            <path d="M -6.5 9.5 Q 0 5 6.5 9.5" fill="none" stroke="#2A2321" stroke-width="2.6" stroke-linecap="round" />
            ${getCheekAccentSVG(species)}
          </g>
        `,
        getFxSVG: (topY = -72, faceY = -30) => `
          <path d="M 23 ${faceY + 2} C 23 ${faceY + 2}, 27 ${faceY + 7.5}, 27 ${faceY + 10} C 27 ${faceY + 12.2}, 25.2 ${faceY + 14}, 23 ${faceY + 14} C 20.8 ${faceY + 14}, 19 ${faceY + 12.2}, 19 ${faceY + 10} C 19 ${faceY + 7.5}, 23 ${faceY + 2}, 23 ${faceY + 2} Z"
                fill="#93C5FD" stroke="#2A2321" stroke-width="2" stroke-linejoin="round" />
        `
      },
      depressed: {
        key: 'depressed',
        label: 'Depressed',
        fill: '#B89B82',
        shade: '#9A7D65',
        textColor: '#9E8168',
        legendFaceSVG: `
          <path d="M 9 23 C 9 10.5, 17 10.5, 17 23" fill="#B89B82" stroke="#2A2321" stroke-width="2" stroke-linecap="round" />
          <path d="M 25 23 C 25 10.5, 33 10.5, 33 23" fill="#B89B82" stroke="#2A2321" stroke-width="2" stroke-linecap="round" />
          <path d="M 17.5 21.5 Q 21 18 24.5 21.5" fill="none" stroke="#2A2321" stroke-width="2.1" stroke-linecap="round" />
        `,
        getFaceSVG: (faceY = -30, species = 'cats') => {
          const pawTop = faceY - 9;
          return `
            <g>
              <!-- Sad downturned mouth visible between raised paws -->
              <path d="M -6 ${faceY + 8.5} Q 0 ${faceY + 3} 6 ${faceY + 8.5}" fill="none" stroke="#2A2321" stroke-width="2.6" stroke-linecap="round" />
              <!-- Two cute front paws raised covering eyes -->
              <path d="M -22 -2 C -23 ${faceY + 8}, -19 ${pawTop}, -13 ${pawTop} C -7 ${pawTop}, -5 ${faceY + 8}, -6 -2" fill="#B89B82" stroke="#2A2321" stroke-width="2.8" stroke-linecap="round" />
              <path d="M 6 -2 C 5 ${faceY + 8}, 7 ${pawTop}, 13 ${pawTop} C 19 ${pawTop}, 23 ${faceY + 8}, 22 -2" fill="#B89B82" stroke="#2A2321" stroke-width="2.8" stroke-linecap="round" />
              <!-- Tiny paw toe lines -->
              <path d="M -15 ${pawTop + 0.5} L -15 ${pawTop + 5} M -11 ${pawTop + 0.5} L -11 ${pawTop + 5} M 11 ${pawTop + 0.5} L 11 ${pawTop + 5} M 15 ${pawTop + 0.5} L 15 ${pawTop + 5}" stroke="#2A2321" stroke-width="2" stroke-linecap="round" />
            </g>
          `;
        },
        getFxSVG: (topY = -74) => `
          <path d="M -8 ${topY} L -8 ${topY + 8} M 0 ${topY - 3} L 0 ${topY + 6} M 8 ${topY} L 8 ${topY + 8}" stroke="#2A2321" stroke-width="2.2" stroke-linecap="round" opacity="0.65" />
        `
      },
      angry: {
        key: 'angry',
        label: 'Angry',
        fill: '#D95C5C',
        shade: '#B84343',
        textColor: '#D95C5C',
        legendFaceSVG: `
          <path d="M 8 10.5 L 16 14 M 34 10.5 L 26 14" stroke="#2A2321" stroke-width="2.2" stroke-linecap="round" />
          <circle cx="12.5" cy="15.5" r="1.8" fill="#2A2321" />
          <circle cx="29.5" cy="15.5" r="1.8" fill="#2A2321" />
          <path d="M 14 22 C 14 17.5, 28 17.5, 28 22 C 28 24, 14 24, 14 22 Z" fill="#FFFDF9" stroke="#2A2321" stroke-width="1.9" stroke-linejoin="round" />
        `,
        getFaceSVG: (faceY = -30, species = 'cats') => `
          <g transform="translate(0, ${faceY})">
            <!-- Steep V-furrowed angry eyebrows -->
            <path d="M -21 -9 L -10 -3.5 M 21 -9 L 10 -3.5" stroke="#2A2321" stroke-width="2.9" stroke-linecap="round" />
            <circle cx="-14.5" cy="-1.5" r="2.6" fill="#2A2321" />
            <circle cx="14.5" cy="-1.5" r="2.6" fill="#2A2321" />
            <!-- Open growling toothy mouth -->
            <path d="M -10 9.5 C -10 3, 10 3, 10 9.5 C 10 13, -10 13, -10 9.5 Z" fill="#FFFDF9" stroke="#2A2321" stroke-width="2.5" stroke-linejoin="round" />
            <path d="M -6 5 L -4.5 8 L -3 5 M 3 5 L 4.5 8 L 6 5" fill="none" stroke="#2A2321" stroke-width="1.8" stroke-linecap="round" />
            ${getCheekAccentSVG(species)}
          </g>
        `,
        getFxSVG: (topY = -68) => `
          <g transform="translate(22, ${topY})">
            <path d="M -5 -2 Q -2 -2 -2 -5 M 2 -5 Q 2 -2 5 -2 M -5 2 Q -2 2 -2 5 M 2 5 Q 2 2 5 2"
                  fill="none" stroke="#D95C5C" stroke-width="2.6" stroke-linecap="round" />
          </g>
        `
      }
    };

    const MOOD_ORDER = ['happy', 'soso', 'excited', 'sad', 'depressed', 'angry'];

    /**
     * Species-aware cheek whiskers or rosy cheek ovals
     */
    function getCheekAccentSVG(species) {
      if (species === 'cats' || species === 'bunnies' || species === 'foxes') {
        return `<path d="M -33 2 L -25 3.5 M -34 7 L -25.5 7 M 25 3.5 L 33 2 M 25.5 7 L 34 7" stroke="#2A2321" stroke-width="2.3" stroke-linecap="round" />`;
      }
      return `
        <ellipse cx="-24" cy="4" rx="4.2" ry="2.4" fill="#F4A29E" opacity="0.7" />
        <ellipse cx="24" cy="4" rx="4.2" ry="2.4" fill="#F4A29E" opacity="0.7" />
      `;
    }

    /**
     * 6 DISTINCT ANIMAL SPECIES DEFINITIONS (1 SINGLE STRAND EACH)
     * Each animal area has:
     * - 1 continuous ground baseline (x=88 to x=792, y=148)
     * - 8 tightly-packed sitting critters (x=142 to x=716, spacing 82px)
     * - Species-unique body silhouettes, ears, tails, and botanical baseline blooms
     */
    const ANIMAL_STRANDS = [
      {
        id: 'cats',
        number: 1,
        title: 'Cozy Cats',
        subtitle: 'Pointed triangular ears, curled right tail, and a blooming purple-blue tulip on the left',
        badgeColor: '#E27D78',
        faceY: -30,
        fxTopY: -76,
        botanical: { side: 'left', x: 102, type: 'tulip-purple' },
        critters: [
          { x: 142, hScale: 1.00, tail: null,    defaultMood: 'soso',      conceptColored: true  },
          { x: 224, hScale: 1.02, tail: null,    defaultMood: 'depressed', conceptColored: true  },
          { x: 306, hScale: 0.90, tail: null,    defaultMood: 'happy',     conceptColored: true  },
          { x: 388, hScale: 1.03, tail: null,    defaultMood: 'excited',   conceptColored: false },
          { x: 470, hScale: 0.87, tail: null,    defaultMood: 'sad',       conceptColored: false },
          { x: 552, hScale: 1.01, tail: null,    defaultMood: 'angry',     conceptColored: false },
          { x: 634, hScale: 0.88, tail: null,    defaultMood: 'soso',      conceptColored: false },
          { x: 716, hScale: 1.00, tail: 'right', defaultMood: 'happy',     conceptColored: false },
        ],
        buildShapeSVG: (c) => {
          const topEar = (-64 * c.hScale).toFixed(1);
          const crown = (-51 * c.hScale).toFixed(1);
          const shoulder = (-36 * c.hScale).toFixed(1);
          const tail = c.tail === 'right'
            ? `<path d="M 41 -4 C 58 -4, 62 -24, 52 -28 C 46 -30, 44 -20, 50 -17" fill="none" stroke="#2A2321" stroke-width="3.2" stroke-linecap="round" />`
            : '';
          return `
            ${tail}
            <path class="critter-body-fill"
              d="M -42 0 C -43 -16, -42 ${shoulder}, -39 ${shoulder} C -37 -49, -34 ${topEar}, -29 ${topEar} C -24 ${topEar}, -19 ${crown}, -14 ${crown} C -5 ${crown}, 5 ${crown}, 14 ${crown} C 19 ${crown}, 24 ${topEar}, 29 ${topEar} C 34 ${topEar}, 37 -49, 39 ${shoulder} C 42 ${shoulder}, 43 -16, 42 0 Z"
              stroke="#2A2321" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round" filter="url(#watercolor-soft)" />
            <path class="critter-detail-shade" d="M -35 -44 C -33 -53, -31 ${topEar}, -29 ${topEar} C -26 ${topEar}, -23 ${crown}, -20 ${crown} Z" />
            <path class="critter-detail-shade" d="M 20 ${crown} C 23 ${crown}, 26 ${topEar}, 29 ${topEar} C 31 ${topEar}, 33 -53, 35 -44 Z" />
          `;
        }
      },
      {
        id: 'puppies',
        number: 2,
        title: 'Floppy-Ear Puppies',
        subtitle: 'Soft rounded floppy ears, snout oval, wagging left & right tails, and a sunny yellow dandelion',
        badgeColor: '#F5B951',
        faceY: -28,
        fxTopY: -74,
        botanical: { side: 'right', x: 778, type: 'dandelion-yellow' },
        critters: [
          { x: 142, hScale: 1.00, tail: 'left',  defaultMood: 'excited',   conceptColored: true  },
          { x: 224, hScale: 0.92, tail: null,    defaultMood: 'happy',     conceptColored: true  },
          { x: 306, hScale: 1.02, tail: null,    defaultMood: 'soso',      conceptColored: true  },
          { x: 388, hScale: 0.89, tail: null,    defaultMood: 'depressed', conceptColored: false },
          { x: 470, hScale: 1.01, tail: null,    defaultMood: 'sad',       conceptColored: false },
          { x: 552, hScale: 0.94, tail: null,    defaultMood: 'angry',     conceptColored: false },
          { x: 634, hScale: 1.00, tail: null,    defaultMood: 'happy',     conceptColored: false },
          { x: 716, hScale: 0.90, tail: 'right', defaultMood: 'excited',   conceptColored: false },
        ],
        buildShapeSVG: (c) => {
          const crown = (-54 * c.hScale).toFixed(1);
          const earDrop = (-22 * c.hScale).toFixed(1);
          const tailLeft = c.tail === 'left'
            ? `<path d="M -41 -6 C -55 -12, -58 -26, -49 -31" fill="none" stroke="#2A2321" stroke-width="3.2" stroke-linecap="round" />`
            : '';
          const tailRight = c.tail === 'right'
            ? `<path d="M 41 -6 C 55 -12, 58 -26, 49 -31" fill="none" stroke="#2A2321" stroke-width="3.2" stroke-linecap="round" />`
            : '';
          return `
            ${tailLeft}${tailRight}
            <!-- Main rounded puppy body -->
            <path class="critter-body-fill"
              d="M -41 0 C -42 -22, -39 ${crown}, 0 ${crown} C 39 ${crown}, 42 -22, 41 0 Z"
              stroke="#2A2321" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round" filter="url(#watercolor-soft)" />
            <!-- Cute floppy ears hanging softly on left & right -->
            <path class="critter-body-fill"
              d="M -31 ${(-46 * c.hScale).toFixed(1)} C -46 ${(-46 * c.hScale).toFixed(1)}, -49 ${earDrop}, -39 ${earDrop} C -33 ${earDrop}, -31 -32, -31 ${(-46 * c.hScale).toFixed(1)} Z"
              stroke="#2A2321" stroke-width="3.1" stroke-linejoin="round" />
            <path class="critter-body-fill"
              d="M 31 ${(-46 * c.hScale).toFixed(1)} C 46 ${(-46 * c.hScale).toFixed(1)}, 49 ${earDrop}, 39 ${earDrop} C 33 ${earDrop}, 31 -32, 31 ${(-46 * c.hScale).toFixed(1)} Z"
              stroke="#2A2321" stroke-width="3.1" stroke-linejoin="round" />
            <!-- Soft muzzle oval -->
            <ellipse class="critter-cream-patch" cx="0" cy="-23" rx="13" ry="9.5" />
          `;
        }
      },
      {
        id: 'bunnies',
        number: 3,
        title: 'Cozy Bunnies',
        subtitle: 'Tall upright ears (with a gentle ear tilt), cotton puff tail, and a lucky clover sprout on the left',
        badgeColor: '#B4C98C',
        faceY: -26,
        fxTopY: -86,
        botanical: { side: 'left', x: 102, type: 'clover-daisy' },
        critters: [
          { x: 142, hScale: 1.00, tail: null,    defaultMood: 'happy',     conceptColored: true  },
          { x: 224, hScale: 0.93, tail: null,    defaultMood: 'soso',      conceptColored: true  },
          { x: 306, hScale: 1.02, tail: null,    defaultMood: 'sad',       conceptColored: true  },
          { x: 388, hScale: 0.90, tail: null,    defaultMood: 'excited',   conceptColored: false },
          { x: 470, hScale: 1.01, tail: null,    defaultMood: 'depressed', conceptColored: false },
          { x: 552, hScale: 0.92, tail: null,    defaultMood: 'angry',     conceptColored: false },
          { x: 634, hScale: 1.00, tail: null,    defaultMood: 'happy',     conceptColored: false },
          { x: 716, hScale: 0.95, tail: 'right', defaultMood: 'soso',      conceptColored: false },
        ],
        buildShapeSVG: (c) => {
          const crown = (-47 * c.hScale).toFixed(1);
          const earTip = (-78 * c.hScale).toFixed(1);
          const puffTail = c.tail === 'right'
            ? `<circle class="critter-body-fill" cx="44" cy="-10" r="7.5" stroke="#2A2321" stroke-width="3" />`
            : '';
          return `
            ${puffTail}
            <!-- Tall Bunny Ears (Left upright, Right slightly tilted for charm) -->
            <path class="critter-body-fill"
              d="M -23 ${crown} C -26 -62, -24 ${earTip}, -17 ${earTip} C -10 ${earTip}, -9 -62, -11 ${crown} Z"
              stroke="#2A2321" stroke-width="3.2" stroke-linejoin="round" />
            <path class="critter-body-fill"
              d="M 11 ${crown} C 11 -62, 16 ${earTip}, 23 ${earTip} C 30 ${earTip}, 28 -60, 23 ${crown} Z"
              stroke="#2A2321" stroke-width="3.2" stroke-linejoin="round" />
            <!-- Inner pink/shaded ear liners -->
            <path class="critter-detail-shade" d="M -19 -50 C -20 -61, -19 ${(-72 * c.hScale).toFixed(1)}, -17 ${(-72 * c.hScale).toFixed(1)} C -14 ${(-72 * c.hScale).toFixed(1)}, -14 -61, -15 -50 Z" />
            <path class="critter-detail-shade" d="M 15 -50 C 16 -61, 18 ${(-72 * c.hScale).toFixed(1)}, 21 ${(-72 * c.hScale).toFixed(1)} C 24 ${(-72 * c.hScale).toFixed(1)}, 23 -60, 20 -50 Z" />
            <!-- Plump sitting bunny body -->
            <path class="critter-body-fill"
              d="M -41 0 C -42 -20, -37 ${crown}, 0 ${crown} C 37 ${crown}, 42 -20, 41 0 Z"
              stroke="#2A2321" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round" filter="url(#watercolor-soft)" />
          `;
        }
      },
      {
        id: 'bears',
        number: 4,
        title: 'Round Bear Cubs',
        subtitle: 'Semicircular teddy ears, soft muzzle patch, stubby round tail, and a woodland berry sprig',
        badgeColor: '#B89B82',
        faceY: -29,
        fxTopY: -76,
        botanical: { side: 'right', x: 778, type: 'berry-sprig' },
        critters: [
          { x: 142, hScale: 1.00, tail: null,    defaultMood: 'depressed', conceptColored: true  },
          { x: 224, hScale: 0.91, tail: null,    defaultMood: 'happy',     conceptColored: true  },
          { x: 306, hScale: 1.02, tail: null,    defaultMood: 'excited',   conceptColored: true  },
          { x: 388, hScale: 0.88, tail: null,    defaultMood: 'soso',      conceptColored: false },
          { x: 470, hScale: 1.01, tail: null,    defaultMood: 'sad',       conceptColored: false },
          { x: 552, hScale: 0.93, tail: null,    defaultMood: 'angry',     conceptColored: false },
          { x: 634, hScale: 1.00, tail: null,    defaultMood: 'happy',     conceptColored: false },
          { x: 716, hScale: 0.90, tail: 'right', defaultMood: 'depressed', conceptColored: false },
        ],
        buildShapeSVG: (c) => {
          const crown = (-55 * c.hScale).toFixed(1);
          const earY = (-52 * c.hScale).toFixed(1);
          const stubTail = c.tail === 'right'
            ? `<circle class="critter-body-fill" cx="43" cy="-9" r="6" stroke="#2A2321" stroke-width="3" />`
            : '';
          return `
            ${stubTail}
            <!-- Semicircular Bear Ears -->
            <circle class="critter-body-fill" cx="-27" cy="${earY}" r="11" stroke="#2A2321" stroke-width="3.2" />
            <circle class="critter-body-fill" cx="27" cy="${earY}" r="11" stroke="#2A2321" stroke-width="3.2" />
            <circle class="critter-detail-shade" cx="-27" cy="${earY}" r="5.5" />
            <circle class="critter-detail-shade" cx="27" cy="${earY}" r="5.5" />
            <!-- Chubby Round Bear Cub Silhouette -->
            <path class="critter-body-fill"
              d="M -42 0 C -43 -23, -38 ${crown}, 0 ${crown} C 38 ${crown}, 43 -23, 42 0 Z"
              stroke="#2A2321" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round" filter="url(#watercolor-soft)" />
            <!-- Soft Cream Muzzle Oval -->
            <ellipse class="critter-cream-patch" cx="0" cy="-23.5" rx="13.5" ry="10" />
          `;
        }
      },
      {
        id: 'foxes',
        number: 5,
        title: 'Sleepy Foxes',
        subtitle: 'Wide pointed ears, cheek fluff tufts, bushy curled tail on the right, and an autumn fern',
        badgeColor: '#D95C5C',
        faceY: -29,
        fxTopY: -78,
        botanical: { side: 'left', x: 102, type: 'fern-mushroom' },
        critters: [
          { x: 142, hScale: 1.00, tail: null,    defaultMood: 'soso',      conceptColored: true  },
          { x: 224, hScale: 0.92, tail: null,    defaultMood: 'angry',     conceptColored: true  },
          { x: 306, hScale: 1.02, tail: null,    defaultMood: 'happy',     conceptColored: true  },
          { x: 388, hScale: 0.89, tail: null,    defaultMood: 'excited',   conceptColored: false },
          { x: 470, hScale: 1.01, tail: null,    defaultMood: 'sad',       conceptColored: false },
          { x: 552, hScale: 0.94, tail: null,    defaultMood: 'depressed', conceptColored: false },
          { x: 634, hScale: 1.00, tail: null,    defaultMood: 'soso',      conceptColored: false },
          { x: 716, hScale: 0.92, tail: 'right', defaultMood: 'happy',     conceptColored: false },
        ],
        buildShapeSVG: (c) => {
          const topEar = (-67 * c.hScale).toFixed(1);
          const crown = (-50 * c.hScale).toFixed(1);
          const bushyTail = c.tail === 'right'
            ? `<path class="critter-body-fill" d="M 40 -2 C 58 -2, 65 -20, 56 -32 C 49 -39, 41 -29, 42 -16 Z" stroke="#2A2321" stroke-width="3.2" stroke-linejoin="round" />`
            : '';
          return `
            ${bushyTail}
            <!-- Fox Silhouette with wide pointed ears & subtle cheek fluff -->
            <path class="critter-body-fill"
              d="M -41 0 C -42 -13, -40 -22, -44 -26 C -39 -29, -39 -36, -38 -40 C -36 -51, -33 ${topEar}, -27 ${topEar} C -21 ${topEar}, -16 ${crown}, -11 ${crown} C -4 ${crown}, 4 ${crown}, 11 ${crown} C 16 ${crown}, 21 ${topEar}, 27 ${topEar} C 33 ${topEar}, 36 -51, 38 -40 C 39 -36, 39 -29, 44 -26 C 40 -22, 42 -13, 41 0 Z"
              stroke="#2A2321" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round" filter="url(#watercolor-soft)" />
            <!-- Cream Fox Cheek & Chest Bib -->
            <path class="critter-cream-patch" d="M -35 -25 C -24 -22, -12 -18, 0 -18 C 12 -18, 24 -22, 35 -25 C 33 -12, 22 -4, 0 -4 C -22 -4, -33 -12, -35 -25 Z" />
          `;
        }
      },
      {
        id: 'frogs',
        number: 6,
        title: 'Chubby Frogs',
        subtitle: 'Rounded top-set eye bumps, wide amphibian belly curve, and a pond lilypad & lotus bud',
        badgeColor: '#A29EC9',
        faceY: -26,
        fxTopY: -74,
        botanical: { side: 'right', x: 778, type: 'lilypad-lotus' },
        critters: [
          { x: 142, hScale: 1.00, tail: null, defaultMood: 'sad',       conceptColored: true  },
          { x: 224, hScale: 0.90, tail: null, defaultMood: 'happy',     conceptColored: true  },
          { x: 306, hScale: 1.02, tail: null, defaultMood: 'excited',   conceptColored: true  },
          { x: 388, hScale: 0.88, tail: null, defaultMood: 'soso',      conceptColored: false },
          { x: 470, hScale: 1.01, tail: null, defaultMood: 'depressed', conceptColored: false },
          { x: 552, hScale: 0.93, tail: null, defaultMood: 'angry',     conceptColored: false },
          { x: 634, hScale: 1.00, tail: null, defaultMood: 'happy',     conceptColored: false },
          { x: 716, hScale: 0.90, tail: null, defaultMood: 'sad',       conceptColored: false },
        ],
        buildShapeSVG: (c) => {
          const bumpTop = (-60 * c.hScale).toFixed(1);
          const dip = (-47 * c.hScale).toFixed(1);
          return `
            <!-- Chubby Frog Silhouette with twin rounded top eye bumps -->
            <path class="critter-body-fill"
              d="M -42 0 C -44 -18, -38 -36, -31 -43 C -31 ${bumpTop}, -13 ${bumpTop}, -11 ${dip} C -4 ${dip}, 4 ${dip}, 11 ${dip} C 13 ${bumpTop}, 31 ${bumpTop}, 31 -43 C 38 -36, 44 -18, 42 0 Z"
              stroke="#2A2321" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round" filter="url(#watercolor-soft)" />
            <!-- Wide soft frog belly patch -->
            <path class="critter-cream-patch" d="M -28 -1 C -28 -15, 28 -15, 28 -1 Z" />
          `;
        }
      }
    ];

    /**
     * Application State
     */
    const state = {
      initialPreset: 'concept', // 'concept' | 'blank'
      trailMode: 'linger',      // 'linger' | 'instant' | 'pin'
      brushMood: 'varied',      // 'varied' | 'happy' | 'soso' | 'excited' | 'sad' | 'depressed' | 'angry'
      critters: {},             // Map of uid -> runtime critter object
      openCodeDrawers: {}       // Map of speciesId -> boolean
    };

    /**
     * Botanical Accent SVG Builder for each strand's baseline
     */
    function buildBotanicalSVG(botanical, y = 148) {
      if (!botanical) return '';
      const { x, type } = botanical;

      if (type === 'tulip-purple') {
        return `
          <g class="baseline-flower" transform="translate(${x}, ${y})" onclick="this.classList.toggle('is-blooming')">
            <path d="M 0 0 C -2 -18, 8 -34, 22 -42" fill="none" stroke="#2A2321" stroke-width="3" stroke-linecap="round" />
            <path d="M -1 -8 C -15 -10, -22 -21, -18 -25 C -13 -27, -4 -18, -1 -8 Z" fill="#A5C27D" stroke="#2A2321" stroke-width="2.8" stroke-linejoin="round" />
            <path d="M 1 -6 C 13 -13, 24 -13, 25 -8 C 24 -2, 11 -2, 1 -6 Z" fill="#A5C27D" stroke="#2A2321" stroke-width="2.8" stroke-linejoin="round" />
            <path d="M 18 -36 C 14 -46, 20 -55, 27 -51 C 31 -56, 40 -54, 39 -45 C 44 -41, 39 -31, 29 -33 C 24 -31, 19 -33, 18 -36 Z"
                  fill="#A999D4" stroke="#2A2321" stroke-width="2.8" stroke-linejoin="round" />
            <circle cx="29" cy="-42" r="3.8" fill="#F4A29E" opacity="0.65" />
            <g class="flower-sparkle">
              <circle cx="12" cy="-58" r="2.4" fill="#A999D4" />
              <circle cx="44" cy="-56" r="2.2" fill="#F5B951" />
            </g>
          </g>
        `;
      }

      if (type === 'dandelion-yellow') {
        return `
          <g class="baseline-flower" transform="translate(${x}, ${y})" onclick="this.classList.toggle('is-blooming')">
            <path d="M 0 0 C 2 -18, -6 -34, -18 -44" fill="none" stroke="#2A2321" stroke-width="3" stroke-linecap="round" />
            <path d="M -1 -7 C -13 -14, -24 -13, -24 -7 C -23 -2, -11 -2, -1 -7 Z" fill="#A5C27D" stroke="#2A2321" stroke-width="2.8" stroke-linejoin="round" />
            <circle cx="-20" cy="-46" r="11" fill="#F5B951" stroke="#2A2321" stroke-width="2.8" />
            <circle cx="-20" cy="-46" r="4.5" fill="#FFFDF9" stroke="#2A2321" stroke-width="2" />
            <g class="flower-sparkle">
              <circle cx="-35" cy="-56" r="2.3" fill="#F5B951" />
              <circle cx="-6" cy="-60" r="2.1" fill="#E27D78" />
            </g>
          </g>
        `;
      }

      if (type === 'clover-daisy') {
        return `
          <g class="baseline-flower" transform="translate(${x}, ${y})" onclick="this.classList.toggle('is-blooming')">
            <path d="M 0 0 C -2 -16, 4 -30, 12 -38" fill="none" stroke="#2A2321" stroke-width="3" stroke-linecap="round" />
            <circle cx="6" cy="-41" r="6" fill="#A5C27D" stroke="#2A2321" stroke-width="2.6" />
            <circle cx="18" cy="-41" r="6" fill="#A5C27D" stroke="#2A2321" stroke-width="2.6" />
            <circle cx="12" cy="-48" r="6" fill="#A5C27D" stroke="#2A2321" stroke-width="2.6" />
            <circle cx="12" cy="-42" r="2.5" fill="#FFFDF9" />
            <g class="flower-sparkle">
              <circle cx="0" cy="-55" r="2.2" fill="#B4C98C" />
              <circle cx="25" cy="-54" r="2.2" fill="#F5B951" />
            </g>
          </g>
        `;
      }

      if (type === 'berry-sprig') {
        return `
          <g class="baseline-flower" transform="translate(${x}, ${y})" onclick="this.classList.toggle('is-blooming')">
            <path d="M 0 0 C 2 -18, -8 -34, -20 -44" fill="none" stroke="#2A2321" stroke-width="3" stroke-linecap="round" />
            <path d="M -2 -14 C -14 -20, -23 -16, -21 -10 C -18 -5, -8 -8, -2 -14 Z" fill="#A5C27D" stroke="#2A2321" stroke-width="2.6" />
            <circle cx="-22" cy="-45" r="5" fill="#E27D78" stroke="#2A2321" stroke-width="2.5" />
            <circle cx="-12" cy="-49" r="4.5" fill="#D95C5C" stroke="#2A2321" stroke-width="2.5" />
            <circle cx="-15" cy="-38" r="4.5" fill="#E27D78" stroke="#2A2321" stroke-width="2.5" />
            <g class="flower-sparkle">
              <circle cx="-31" cy="-54" r="2.2" fill="#E27D78" />
            </g>
          </g>
        `;
      }

      if (type === 'fern-mushroom') {
        return `
          <g class="baseline-flower" transform="translate(${x}, ${y})" onclick="this.classList.toggle('is-blooming')">
            <!-- Little woodland mushroom -->
            <rect x="6" y="-14" width="8" height="14" rx="2" fill="#FFFDF9" stroke="#2A2321" stroke-width="2.6" />
            <path d="M 0 -13 C 0 -26, 20 -26, 20 -13 Z" fill="#E27D78" stroke="#2A2321" stroke-width="2.8" stroke-linejoin="round" />
            <circle cx="7" cy="-19" r="1.8" fill="#FFFDF9" />
            <circle cx="14" cy="-18" r="1.5" fill="#FFFDF9" />
            <g class="flower-sparkle">
              <circle cx="10" cy="-32" r="2.2" fill="#F5B951" />
            </g>
          </g>
        `;
      }

      // lilypad-lotus
      return `
        <g class="baseline-flower" transform="translate(${x}, ${y})" onclick="this.classList.toggle('is-blooming')">
          <ellipse cx="-14" cy="-3" rx="16" ry="4.5" fill="#A5C27D" stroke="#2A2321" stroke-width="2.6" />
          <path d="M -14 -5 C -22 -16, -18 -26, -14 -28 C -10 -26, -6 -16, -14 -5 Z" fill="#F4A29E" stroke="#2A2321" stroke-width="2.6" stroke-linejoin="round" />
          <path d="M -14 -5 C -26 -11, -26 -21, -19 -22" fill="none" stroke="#2A2321" stroke-width="2.4" stroke-linecap="round" />
          <path d="M -14 -5 C -2 -11, -2 -21, -9 -22" fill="none" stroke="#2A2321" stroke-width="2.4" stroke-linecap="round" />
          <g class="flower-sparkle">
            <circle cx="-14" cy="-35" r="2.3" fill="#F4A29E" />
          </g>
        </g>
      `;
    }

    /**
     * Generates the inner SVG markup for a single animal strand (used by both live UI and standalone code export)
     */
    function buildSingleStrandSVGInner(strand, presetMode) {
      const y = 148;
      const botanicalHtml = buildBotanicalSVG(strand.botanical, y);

      const crittersHtml = strand.critters.map((cSpec, idx) => {
        const uid = `${strand.id}-${idx}`;
        const isInitiallyColored = presetMode === 'concept' && cSpec.conceptColored;
        const moodObj = MOODS[cSpec.defaultMood];

        return `
          <g
            id="critter-node-${uid}"
            class="lineup-critter mood-${moodObj.key} ${isInitiallyColored ? 'is-colored' : ''}"
            data-uid="${uid}"
            transform="translate(${cSpec.x}, ${y})"
            style="--mood-fill: ${moodObj.fill}; --mood-shade: ${moodObj.shade}; --face-origin-y: ${strand.faceY}px;"
            onpointerenter="onCritterEnter('${uid}')"
            onpointerleave="onCritterLeave('${uid}')"
            onclick="onCritterClick('${uid}')"
          >
            <!-- Seamless hit target covering full critter width & height -->
            <rect x="-42" y="-86" width="84" height="88" fill="transparent" />

            <g class="critter-motion-wrap">
              ${strand.buildShapeSVG(cSpec)}

              <!-- Dynamic Hand-Drawn Facial Expression Layer -->
              <g id="critter-face-${uid}" class="critter-face-layer">
                ${moodObj.getFaceSVG(strand.faceY, strand.id)}
              </g>

              <!-- Dynamic Sakuga Particle Layer above Head -->
              <g id="critter-fx-${uid}" class="critter-fx-layer">
                ${moodObj.getFxSVG(strand.fxTopY, strand.faceY)}
              </g>
            </g>
          </g>
        `;
      }).join('');

      return `
        ${botanicalHtml}
        ${crittersHtml}
        <!-- Continuous Hand-Drawn Ground Baseline for ${strand.title} -->
        <line x1="88" y1="${y}" x2="792" y2="${y}" stroke="#2A2321" stroke-width="3.2" stroke-linecap="round" />
      `;
    }

    /**
     * Generates complete, self-contained HTML + CSS + SVG + JS code for a single animal strand
     */
    function generateStandaloneCodeForStrand(strand) {
      const svgInner = buildSingleStrandSVGInner(strand, 'concept');
      return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>${strand.title} — Cozy Mood Strand</title>
  <style>
    body {
      margin: 0;
      min-height: 100vh;
      display: grid;
      place-items: center;
      background: #FAF8F3;
      font-family: system-ui, -apple-system, sans-serif;
    }
    .sketch-card {
      width: min(92vw, 880px);
      background: #FFFDF9;
      border: 1.5px solid rgba(42, 35, 33, 0.15);
      border-radius: 24px;
      padding: 24px;
      box-shadow: 0 10px 30px -10px rgba(42, 35, 33, 0.1);
    }
    .lineup-critter { cursor: pointer; }
    .lineup-critter .critter-motion-wrap {
      transform-origin: 0px 0px;
      transition: transform 0.28s cubic-bezier(0.34, 1.56, 0.64, 1);
    }
    .lineup-critter .critter-body-fill {
      fill: #FFFDF9;
      transition: fill 0.32s cubic-bezier(0.22, 1, 0.36, 1);
    }
    .lineup-critter .critter-detail-shade {
      fill: transparent;
      opacity: 0;
      transition: fill 0.32s ease, opacity 0.28s ease;
    }
    .lineup-critter .critter-cream-patch {
      fill: #FFFDF9;
      opacity: 0;
      transition: opacity 0.28s ease;
    }
    .lineup-critter .critter-face-layer,
    .lineup-critter .critter-fx-layer {
      opacity: 0;
      transform: scale(0.68) translateY(3px);
      transition: opacity 0.22s ease, transform 0.34s cubic-bezier(0.34, 1.56, 0.64, 1);
      pointer-events: none;
    }
    .lineup-critter.is-colored .critter-body-fill { fill: var(--mood-fill); }
    .lineup-critter.is-colored .critter-detail-shade { fill: var(--mood-shade); opacity: 0.52; }
    .lineup-critter.is-colored .critter-cream-patch { opacity: 0.92; }
    .lineup-critter.is-colored .critter-face-layer,
    .lineup-critter.is-colored .critter-fx-layer {
      opacity: 1;
      transform: scale(1) translateY(0px);
    }
    .lineup-critter:hover .critter-motion-wrap {
      transform: translateY(-2.5px) scale(1.025, 0.985);
    }
  </style>
</head>
<body>
  <div class="sketch-card">
    <svg viewBox="0 0 880 175" shape-rendering="geometricPrecision" style="width:100%;height:auto;display:block;overflow:visible;">
      ${svgInner}
    </svg>
  </div>
  <script>
    const timers = {};
    const pinned = {};
    document.querySelectorAll('.lineup-critter').forEach(el => {
      const uid = el.dataset.uid;
      if (el.classList.contains('is-colored')) pinned[uid] = true;
    });
    function onCritterEnter(uid) {
      clearTimeout(timers[uid]);
      document.getElementById('critter-node-' + uid)?.classList.add('is-colored');
    }
    function onCritterLeave(uid) {
      if (pinned[uid]) return;
      timers[uid] = setTimeout(() => {
        if (!pinned[uid]) document.getElementById('critter-node-' + uid)?.classList.remove('is-colored');
      }, 1200);
    }
    function onCritterClick(uid) {
      pinned[uid] = !pinned[uid];
      document.getElementById('critter-node-' + uid)?.classList.toggle('is-colored', pinned[uid]);
    }
  <\/script>
</body>
</html>`;
    }

    /**
     * Renders all 6 Separate Animal Areas into #animal-areas-container
     */
    function renderAllAnimalAreas() {
      const container = document.getElementById('animal-areas-container');
      state.critters = {};

      container.innerHTML = ANIMAL_STRANDS.map(strand => {
        // Register each critter in runtime state
        strand.critters.forEach((cSpec, idx) => {
          const uid = `${strand.id}-${idx}`;
          const isInitiallyColored = state.initialPreset === 'concept' && cSpec.conceptColored;
          state.critters[uid] = {
            uid,
            speciesId: strand.id,
            speciesTitle: strand.title,
            idx,
            faceY: strand.faceY,
            fxTopY: strand.fxTopY,
            defaultMood: cSpec.defaultMood,
            activeMood: cSpec.defaultMood,
            pinned: isInitiallyColored,
            lingerTimer: null
          };
        });

        const isCodeOpen = !!state.openCodeDrawers[strand.id];
        const standaloneCode = isCodeOpen ? escapeHTML(generateStandaloneCodeForStrand(strand)) : '';

        return `
          <section
            id="area-${strand.id}"
            aria-label="Area ${strand.number}: ${strand.title}"
            class="sketch-sheet rounded-3xl border border-[#2A2321]/15 overflow-hidden transition-all"
          >
            <!-- Area Card Header -->
            <div class="px-5 sm:px-7 pt-5 pb-3 border-b border-dashed border-[#2A2321]/14 flex flex-wrap items-center justify-between gap-3">
              <div class="flex items-center gap-3">
                <span
                  class="w-7 h-7 rounded-xl text-xs font-mono font-bold text-[#FFFDF9] flex items-center justify-center shrink-0 shadow-2xs"
                  style="background-color: ${strand.badgeColor}; border: 1.5px solid #2A2321;"
                >
                  ${strand.number}
                </span>
                <div>
                  <div class="flex items-center gap-2">
                    <h2 class="font-hand text-lg sm:text-xl font-bold text-[#2A2321]">
                      ${strand.title}
                    </h2>
                    <span class="px-2 py-0.5 rounded-full text-[10px] font-mono font-semibold bg-[#2A2321]/7 text-[#2A2321]/75">
                      1 STRAND • 8 CRITTERS
                    </span>
                  </div>
                  <p class="text-xs text-[#2A2321]/65">${strand.subtitle}</p>
                </div>
              </div>

              <!-- Per-Strand Actions -->
              <div class="flex flex-wrap items-center gap-1.5">
                <button
                  type="button"
                  onclick="waveSingleStrand('${strand.id}')"
                  class="px-2.5 py-1.5 rounded-xl text-[11px] font-semibold bg-[#FAF8F3] hover:bg-[#2A2321] hover:text-[#FFFDF9] text-[#2A2321] border border-[#2A2321]/15 transition-all cursor-pointer"
                >
                  Wave Strand
                </button>
                <button
                  type="button"
                  onclick="resetSingleStrand('${strand.id}')"
                  class="px-2.5 py-1.5 rounded-xl text-[11px] font-semibold bg-[#FAF8F3] hover:bg-[#2A2321]/10 text-[#2A2321] border border-[#2A2321]/15 transition-all cursor-pointer"
                >
                  Reset
                </button>
                <button
                  type="button"
                  onclick="downloadStrandSVG('${strand.id}')"
                  class="px-2.5 py-1.5 rounded-xl text-[11px] font-semibold bg-[#FAF8F3] hover:bg-[#2A2321]/10 text-[#2A2321] border border-[#2A2321]/15 transition-all cursor-pointer"
                >
                  Download SVG
                </button>
                <button
                  type="button"
                  onclick="toggleStrandCodeDrawer('${strand.id}')"
                  class="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-[11px] font-semibold ${isCodeOpen ? 'bg-[#E27D78] text-white' : 'bg-[#2A2321] text-[#FFFDF9] hover:bg-[#3d3431]'} transition-all cursor-pointer"
                >
                  <svg class="w-3.5 h-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">
                    <polyline points="16 18 22 12 16 6" />
                    <polyline points="8 6 2 12 8 18" />
                  </svg>
                  <span>${isCodeOpen ? 'Hide Standalone Code' : 'View / Copy Standalone Code'}</span>
                </button>
              </div>
            </div>

            <!-- Single-Strand High-DPI Vector Stage -->
            <div class="px-3 sm:px-7 py-5 overflow-x-auto">
              <div class="min-w-[640px] max-w-[880px] mx-auto">
                <svg
                  id="svg-strand-${strand.id}"
                  data-species="${strand.id}"
                  viewBox="0 0 880 172"
                  shape-rendering="geometricPrecision"
                  class="strand-svg w-full h-auto block select-none overflow-visible touch-pan-y"
                  role="img"
                  aria-label="Single strand of 8 ${strand.title}"
                >
                  ${buildSingleStrandSVGInner(strand, state.initialPreset)}
                </svg>
              </div>
            </div>

            <!-- Dedicated Per-Animal Standalone Code Drawer -->
            ${isCodeOpen ? `
              <div class="border-t border-[#2A2321]/15 bg-[#1F1B1A] text-[#FAF8F3]">
                <div class="px-4 py-2.5 bg-[#2A2321] border-b border-white/10 flex flex-wrap items-center justify-between gap-2">
                  <div class="flex items-center gap-2">
                    <span class="px-2 py-0.5 rounded bg-[#E27D78] text-white text-[10px] font-mono font-bold">
                      STANDALONE HTML + SVG + CSS + JS
                    </span>
                    <span class="text-xs font-mono text-white/80">
                      ${strand.id}_mood_strand.html
                    </span>
                  </div>
                  <button
                    type="button"
                    onclick="copyStrandStandaloneCode('${strand.id}')"
                    class="inline-flex items-center gap-1.5 px-3 py-1 rounded-lg text-[11px] font-semibold bg-[#B4C98C] hover:bg-[#a3ba79] text-[#2A2321] transition-all cursor-pointer"
                  >
                    <svg class="w-3.5 h-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">
                      <rect x="9" y="9" width="13" height="13" rx="2" ry="2" />
                      <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1" />
                    </svg>
                    <span>Copy ${strand.title} Code</span>
                  </button>
                </div>
                <div class="p-4 overflow-auto max-h-[300px] text-xs font-mono leading-relaxed text-[#FAF8F3]/90">
                  <pre class="whitespace-pre-wrap break-words">${standaloneCode}</pre>
                </div>
              </div>
            ` : ''}
          </section>
        `;
      }).join('');

      setupTouchSweepAllStrands();
    }

    /**
     * Enables smooth touch-drag sweeping across critters on mobile & tablet screens
     */
    function setupTouchSweepAllStrands() {
      document.querySelectorAll('.strand-svg').forEach(svg => {
        let lastTouchedUid = null;

        svg.addEventListener('touchmove', (e) => {
          if (!e.touches || !e.touches[0]) return;
          const touch = e.touches[0];
          const target = document.elementFromPoint(touch.clientX, touch.clientY);
          const group = target && target.closest ? target.closest('.lineup-critter') : null;
          const uid = group ? group.dataset.uid : null;

          if (uid && uid !== lastTouchedUid) {
            if (lastTouchedUid) onCritterLeave(lastTouchedUid);
            onCritterEnter(uid);
            lastTouchedUid = uid;
          }
        }, { passive: true });

        svg.addEventListener('touchend', () => {
          if (lastTouchedUid) {
            onCritterLeave(lastTouchedUid);
            lastTouchedUid = null;
          }
        });
      });
    }

    /**
     * Applies a chosen mood (color, expression SVG, Sakuga FX SVG, and animation class) to a critter node
     */
    function applyMoodToCritter(critterObj, moodKey) {
      const mood = MOODS[moodKey] || MOODS[critterObj.defaultMood];
      critterObj.activeMood = mood.key;

      const node = document.getElementById(`critter-node-${critterObj.uid}`);
      const faceEl = document.getElementById(`critter-face-${critterObj.uid}`);
      const fxEl = document.getElementById(`critter-fx-${critterObj.uid}`);
      if (!node || !faceEl || !fxEl) return;

      node.style.setProperty('--mood-fill', mood.fill);
      node.style.setProperty('--mood-shade', mood.shade);

      Object.keys(MOODS).forEach(k => node.classList.remove(`mood-${k}`));
      node.classList.add(`mood-${mood.key}`);

      faceEl.innerHTML = mood.getFaceSVG(critterObj.faceY, critterObj.speciesId);
      fxEl.innerHTML = mood.getFxSVG(critterObj.fxTopY, critterObj.faceY);
    }

    /**
     * Pointer Enter Handler
     */
    function onCritterEnter(uid) {
      const critter = state.critters[uid];
      if (!critter) return;

      clearTimeout(critter.lingerTimer);

      const targetMood = state.brushMood === 'varied' ? critter.defaultMood : state.brushMood;
      applyMoodToCritter(critter, targetMood);

      const node = document.getElementById(`critter-node-${uid}`);
      if (node) node.classList.add('is-colored');

      if (state.trailMode === 'pin') {
        critter.pinned = true;
      }

      document.getElementById('global-status-pill').textContent =
        `${critter.speciesTitle} #${critter.idx + 1} • ${MOODS[targetMood].label}`;
    }

    /**
     * Pointer Leave Handler
     */
    function onCritterLeave(uid) {
      const critter = state.critters[uid];
      if (!critter || critter.pinned || state.trailMode === 'pin') return;

      const node = document.getElementById(`critter-node-${uid}`);
      if (!node) return;

      if (state.trailMode === 'linger') {
        clearTimeout(critter.lingerTimer);
        critter.lingerTimer = setTimeout(() => {
          if (!critter.pinned) node.classList.remove('is-colored');
        }, 1200);
      } else {
        node.classList.remove('is-colored');
      }
    }

    /**
     * Click Handler: Toggle pin/colored state on individual critter
     */
    function onCritterClick(uid) {
      const critter = state.critters[uid];
      if (!critter) return;
      const node = document.getElementById(`critter-node-${uid}`);
      if (!node) return;

      clearTimeout(critter.lingerTimer);
      critter.pinned = !critter.pinned;

      if (critter.pinned) {
        const targetMood = state.brushMood === 'varied' ? critter.defaultMood : state.brushMood;
        applyMoodToCritter(critter, targetMood);
        node.classList.add('is-colored');
      } else {
        node.classList.remove('is-colored');
      }
    }

    /**
     * Renders the 6 Mood Brush Swatches in the Sticky Header
     */
    function renderMoodBrushBar() {
      const bar = document.getElementById('mood-brush-bar');
      bar.innerHTML = MOOD_ORDER.map(key => {
        const m = MOODS[key];
        const isSelected = state.brushMood === key;
        return `
          <button
            type="button"
            onclick="setBrushMood('${key}')"
            class="legend-mood-item inline-flex items-center gap-1.5 px-2.5 py-1 rounded-xl border text-xs font-hand font-bold ${isSelected ? 'bg-[#2A2321]/8 border-[#2A2321] shadow-2xs' : 'bg-[#FFFDF9] border-[#2A2321]/12 hover:bg-[#FAF8F3]'}"
            aria-label="Select ${m.label} mood brush"
          >
            <span class="w-3.5 h-3.5 rounded-xs border border-[#2A2321] shrink-0" style="background-color: ${m.fill};"></span>
            <svg width="26" height="18" viewBox="0 0 42 28" class="shrink-0 overflow-visible">
              ${m.legendFaceSVG}
            </svg>
            <span style="color: ${m.textColor};">${m.label}</span>
          </button>
        `;
      }).join('');
    }

    function setBrushMood(moodKey) {
      state.brushMood = moodKey;
      renderMoodBrushBar();

      const variedBtn = document.getElementById('btn-brush-varied');
      if (moodKey === 'varied') {
        variedBtn.className = 'inline-flex items-center gap-1.5 px-2.5 py-1 rounded-xl text-[11px] font-semibold bg-[#2A2321] text-[#FFFDF9] cursor-pointer transition-all';
      } else {
        variedBtn.className = 'inline-flex items-center gap-1.5 px-2.5 py-1 rounded-xl text-[11px] font-semibold bg-[#FFFDF9] hover:bg-[#2A2321]/8 text-[#2A2321] border border-[#2A2321]/15 cursor-pointer transition-all';
      }
    }

    function setInitialPreset(preset) {
      state.initialPreset = preset;
      const btnConcept = document.getElementById('btn-preset-concept');
      const btnBlank = document.getElementById('btn-preset-blank');

      if (preset === 'concept') {
        btnConcept.className = 'px-2.5 py-1 rounded-lg text-[11px] font-semibold bg-[#2A2321] text-[#FFFDF9] shadow-2xs transition-all cursor-pointer';
        btnBlank.className = 'px-2.5 py-1 rounded-lg text-[11px] font-semibold text-[#2A2321]/70 hover:text-[#2A2321] transition-all cursor-pointer';
      } else {
        btnBlank.className = 'px-2.5 py-1 rounded-lg text-[11px] font-semibold bg-[#2A2321] text-[#FFFDF9] shadow-2xs transition-all cursor-pointer';
        btnConcept.className = 'px-2.5 py-1 rounded-lg text-[11px] font-semibold text-[#2A2321]/70 hover:text-[#2A2321] transition-all cursor-pointer';
      }

      Object.values(state.critters).forEach(c => clearTimeout(c.lingerTimer));
      renderAllAnimalAreas();
      showToast(preset === 'concept' ? 'Concept Art Default: First 3 critters per strand pre-colored' : 'All White Canvas: All 48 critters reset to crisp white');
    }

    function setTrailMode(mode) {
      state.trailMode = mode;
      document.querySelectorAll('.trail-btn').forEach(btn => {
        const active = btn.dataset.trail === mode;
        btn.className = active
          ? 'trail-btn px-2.5 py-1 rounded-lg text-[11px] font-semibold bg-[#2A2321] text-[#FFFDF9] transition-all cursor-pointer'
          : 'trail-btn px-2.5 py-1 rounded-lg text-[11px] font-semibold text-[#2A2321]/70 hover:text-[#2A2321] transition-all cursor-pointer';
      });
    }

    /**
     * Wave Animations (Per-Strand & All-Strands)
     */
    function waveSingleStrand(speciesId, baseDelay = 0) {
      const strand = ANIMAL_STRANDS.find(s => s.id === speciesId);
      if (!strand) return;

      strand.critters.forEach((_, idx) => {
        const uid = `${speciesId}-${idx}`;
        const critter = state.critters[uid];
        const delay = baseDelay + idx * 70;

        setTimeout(() => onCritterEnter(uid), delay);
        setTimeout(() => {
          if (critter && !critter.pinned && state.trailMode !== 'pin') {
            document.getElementById(`critter-node-${uid}`)?.classList.remove('is-colored');
          }
        }, delay + 1300);
      });
    }

    function triggerWaveAllStrands() {
      ANIMAL_STRANDS.forEach((strand, sIdx) => {
        waveSingleStrand(strand.id, sIdx * 160);
      });
      showToast('Sweeping rainbow mood wave across all 6 animal strands!');
    }

    function resetSingleStrand(speciesId) {
      const strand = ANIMAL_STRANDS.find(s => s.id === speciesId);
      if (!strand) return;
      strand.critters.forEach((cSpec, idx) => {
        const uid = `${speciesId}-${idx}`;
        const critter = state.critters[uid];
        if (!critter) return;
        clearTimeout(critter.lingerTimer);
        const shouldColor = state.initialPreset === 'concept' && cSpec.conceptColored;
        critter.pinned = shouldColor;
        applyMoodToCritter(critter, cSpec.defaultMood);
        const node = document.getElementById(`critter-node-${uid}`);
        if (node) node.classList.toggle('is-colored', shouldColor);
      });
      showToast(`Reset ${strand.title} strand`);
    }

    function resetAllStrands() {
      Object.values(state.critters).forEach(c => clearTimeout(c.lingerTimer));
      renderAllAnimalAreas();
      document.getElementById('global-status-pill').textContent = '6 animals • 8 critters per strand';
      showToast('Reset all 6 animal strands');
    }

    /**
     * Standalone Code Drawer Toggle & Copy
     */
    function toggleStrandCodeDrawer(speciesId) {
      state.openCodeDrawers[speciesId] = !state.openCodeDrawers[speciesId];
      renderAllAnimalAreas();
    }

    function copyStrandStandaloneCode(speciesId) {
      const strand = ANIMAL_STRANDS.find(s => s.id === speciesId);
      if (!strand) return;
      const code = generateStandaloneCodeForStrand(strand);
      const ta = document.createElement('textarea');
      ta.value = code;
      ta.style.position = 'fixed';
      ta.style.opacity = '0';
      document.body.appendChild(ta);
      ta.select();
      try {
        document.execCommand('copy');
        showToast(`Copied standalone code for ${strand.title}!`);
      } catch (e) {
        showToast('Unable to copy automatically');
      } finally {
        document.body.removeChild(ta);
      }
    }

    /**
     * High-DPI SVG Download for a single animal strand
     */
    function downloadStrandSVG(speciesId) {
      const strand = ANIMAL_STRANDS.find(s => s.id === speciesId);
      const svgEl = document.getElementById(`svg-strand-${speciesId}`);
      if (!strand || !svgEl) return;

      const clone = svgEl.cloneNode(true);
      clone.setAttribute('xmlns', 'http://www.w3.org/2000/svg');
      clone.setAttribute('width', '1760');
      clone.setAttribute('height', '344');

      strand.critters.forEach((_, idx) => {
        const uid = `${speciesId}-${idx}`;
        const origNode = document.getElementById(`critter-node-${uid}`);
        const cloneNode = clone.querySelector(`#critter-node-${uid}`);
        const critter = state.critters[uid];
        if (!origNode || !cloneNode || !critter) return;

        const isColored = origNode.classList.contains('is-colored');
        const bodyPaths = cloneNode.querySelectorAll('.critter-body-fill');
        const faceGroup = cloneNode.querySelector('.critter-face-layer');
        const fxGroup = cloneNode.querySelector('.critter-fx-layer');

        if (isColored) {
          const mood = MOODS[critter.activeMood];
          bodyPaths.forEach(p => p.setAttribute('fill', mood.fill));
          if (faceGroup) faceGroup.setAttribute('opacity', '1');
          if (fxGroup) fxGroup.setAttribute('opacity', '1');
        } else {
          bodyPaths.forEach(p => p.setAttribute('fill', '#FFFDF9'));
          if (faceGroup) faceGroup.setAttribute('opacity', '0');
          if (fxGroup) fxGroup.setAttribute('opacity', '0');
        }
      });

      const serializer = new XMLSerializer();
      const source = '<?xml version="1.0" encoding="UTF-8"?>\n' + serializer.serializeToString(clone);
      const blob = new Blob([source], { type: 'image/svg+xml;charset=utf-8' });
      const url = URL.createObjectURL(blob);

      const a = document.createElement('a');
      a.href = url;
      a.download = `${speciesId}-mood-strand-hd.svg`;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      URL.revokeObjectURL(url);
      showToast(`Exported ${speciesId}-mood-strand-hd.svg`);
    }

    function escapeHTML(str) {
      return str
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;');
    }

    let toastTimer = null;
    function showToast(msg) {
      const box = document.getElementById('toast-box');
      document.getElementById('toast-msg').textContent = msg;
      box.classList.remove('opacity-0', 'translate-y-2');
      box.classList.add('opacity-100', 'translate-y-0');
      clearTimeout(toastTimer);
      toastTimer = setTimeout(() => {
        box.classList.add('opacity-0', 'translate-y-2');
        box.classList.remove('opacity-100', 'translate-y-0');
      }, 2200);
    }

    window.addEventListener('DOMContentLoaded', () => {
      renderMoodBrushBar();
      renderAllAnimalAreas();
    });