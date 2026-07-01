import { Card, UserProfile, Transaction } from './types';

export const INITIAL_PROFILE: UserProfile = {
  name: "James Antonio",
  avatar: "https://lh3.googleusercontent.com/aida-public/AB6AXuDUiptRoxLhm5sEnN-fmcRenB1GGrE5Dk1uQcLa37wCQxnkD_fvdS6TYlucYxQOwU61mboz-evZE1gkGBHfZEF9TnpaNkdu4ZmVS0uZqqtysQ_iKAT1Q3X2VUGN4em3ukFpQmoAVnsW5PY3Yzw9YTUfZWo6llFTCPrmAdaiOlRoksOOotn_800WJvHmsl7fUaeqfrdryjvOioBdS06FzxjIRGAPAk45Ig-rIBCsPkNQPL2BG4EOiSz13I04UAJHNyjnI9Np42jHbPQ",
  walletBalance: 25000.00,
  binderValue: 42850.24,
  streakDays: 45
};

export const ALL_MARKETPLACE_CARDS: Card[] = [
  {
    id: "pikachu-illustrator",
    title: "Pikachu Illustrator - Mint 10",
    game: "pokemon",
    rarity: "Grail Asset",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuCWBKDebWiZ2ojmLs6eOIpUp1lqEAUx2BPUuzww8d9W4_AyJidUbdD4yl-cbtUalnfoxy340ydwMtuaLEg3jHBr27uG4Vb1EhtrBPsN7gJNNBUJHKQUCeuz3fpXo1bkNgMj81566BHWXlG2-b6qSFCW3JloGfA56X3mS_dbpQuwZDqdTx7ac6TYv2rHgTYM5KPlEbzWuAUFct2uxUTYskzoWGy3aVJ5Z-pcclKkZ7E-EHu4RBuYhP6uk9RUddAE2pv5qAx9WiteqGg",
    price: 450000.00,
    trend: 12.4,
    grade: "PSA 10",
    status: "For Sale",
    description: "Originally awarded to the winners of the 1998 CoroCoro Comic Illustration Contest, this card is widely considered the 'Holy Grail' of Pokémon TCG collecting. Encased in a museum-grade archival slab.",
    year: 1998,
    language: "Japanese",
    finish: "Foil",
    region: "Kyoto, JP",
    seller: {
      name: "Vault Reserve",
      rating: 4.9,
      reviewsCount: 1200,
      avatar: "https://lh3.googleusercontent.com/aida-public/AB6AXuCbnPq-4gKFn34vNNL1e5S3TJ2J7tDHcEORVb0oC0qcvd5vYURrNmHPNERROkGsnJDdHgm7yGYB7o1PKSWUMuuvI1NrL6k3Iduqty_dIQ_vLHqNfmAIvuEv3XoQwCgDWOVpMeNJP0nARFgscMyYw8HfX39msH3zg7zEGUD-okgZllFyw9KdxyAEJwaT1KLxJ19-BRN7StZfI72kUr1QIV3IG5I9x7ieLxsuha3o51MN2v0drWUxStZhlatki-oAzFprS-6HL489mN8"
    },
    metrics: {
      surface: 98.2,
      corners: 100,
      edges: 95.8,
      centering: 99.1,
      authenticity: 99.8
    }
  },
  {
    id: "charizard-1st-edition",
    title: "Charizard 1st Edition Shadowless",
    game: "pokemon",
    rarity: "ULTRA RARE",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuAiXGDMK69ppI1mMoQn9i-ZZ26vk6q35Z6Y4jn_fdoc1ktHxoS6eo6JeM5gO8oRQAjA-UACV6s-KmpIL4gBwKJNjJ_GqAwfT9bt7kHuTsXOykluqDAOwUM6wJBvpPUBP09SV0Um3_7qv0h1YlmObGd6PNMkICqDTv6Tr_NOiwsPgorVpew4kXYPf0Ne5GebyMRJFFocJ7ZO9-QaZ5tDESlrCo8UWZgqUBmRG_z-UgnlSq0Nyi-vd06PNZuZh5CfX3d4LkKVBEbDPJg",
    price: 342000.00,
    trend: 12.4,
    grade: "PSA 10",
    status: "For Sale",
    description: "The crown jewel of the base set. This 1st Edition Shadowless Charizard represents the absolute pinnacle of English Pokemon TCG collecting. Complete gem-mint slab verification.",
    year: 1999,
    language: "English",
    finish: "Holo Foil",
    region: "California, USA",
    seller: {
      name: "Apex Collectibles",
      rating: 4.8,
      reviewsCount: 340,
      avatar: "https://lh3.googleusercontent.com/aida-public/AB6AXuDb-mUY2xV0wHXbkUe4jiq59nkHSHXUOUX3IdgyEWcygWFIPaG3I1quXiI-jlVTqWZD3Acbs-qqc4ngNrZYRngfTJPYc2lDZTjtyvnYmETW_-72C5sZ2GIlsHScAvV8gdin2aNQlP6vyxKL-5KtvsNa423fvClCYmRZR77rfRntqP9FrTy9ch2oy15QeP7sN_9OliR6U0IglT-sVp9EjA9wNYvVF1CZW_9VPU18GAicUcTYtSqP8Q7ovDfOIWQ8Rc5My6T0AnqhHQ4"
    },
    metrics: {
      surface: 97.4,
      corners: 98.9,
      edges: 96.5,
      centering: 98.0,
      authenticity: 99.5
    }
  },
  {
    id: "black-lotus-retro",
    title: "Black Lotus (Retro)",
    game: "magic",
    rarity: "ULTRA RARE",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuAzGFX5ZUbmWb-gtQDWq7jcBQWmYtvDMsI97p94zPtHg-gsFq8VyeLhndATsAZwpUAyCsbeB5VAMb2LWazuLS-Y6mAu2X0JJknepmPWJ6PGKTx7gyT6w9whutylB-mPB8uKiPR8rA4mK6bFujgNZn0u3EgTsKt8iNP-ZX5h-KvrnorVaTPW3nGo_77p2U1ytLIyDJ1QsfWLGN3emls35vnOOecz9s2zeSm6_ZF0QWctgQm8NK7aXMxCy9vASdBYZiTgYN8TbnKTWkQ",
    price: 12450.00,
    trend: 8.1,
    grade: "BGS 9.5",
    status: "For Sale",
    description: "The ultimate power artifact of Magic: The Gathering. Adds 3 mana of any color. Vintage foil retro-frame print with breathtaking details.",
    year: 1993,
    language: "English",
    finish: "Foil",
    region: "Seattle, USA",
    seller: {
      name: "Lotus Vault",
      rating: 5.0,
      reviewsCount: 520,
      avatar: "https://lh3.googleusercontent.com/aida-public/AB6AXuDb-mUY2xV0wHXbkUe4jiq59nkHSHXUOUX3IdgyEWcygWFIPaG3I1quXiI-jlVTqWZD3Acbs-qqc4ngNrZYRngfTJPYc2lDZTjtyvnYmETW_-72C5sZ2GIlsHScAvV8gdin2aNQlP6vyxKL-5KtvsNa423fvClCYmRZR77rfRntqP9FrTy9ch2oy15QeP7sN_9OliR6U0IglT-sVp9EjA9wNYvVF1CZW_9VPU18GAicUcTYtSqP8Q7ovDfOIWQ8Rc5My6T0AnqhHQ4"
    },
    metrics: {
      surface: 95.8,
      corners: 96.0,
      edges: 94.2,
      centering: 98.5,
      authenticity: 99.2
    }
  },
  {
    id: "dark-magician-girl",
    title: "Dark Magician Girl",
    game: "yugioh",
    rarity: "SECRET RARE",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuBaRCMK0dCdAwE2OTo0iVNUpn4r6aW7P7A3pDDkT3xQQxNcCF7WVTBu1LY4cbFELo5h-LgVjnSeXhIBll1RDMRxvqG-5tJf9zM5jSFSyDTAa4b1BckNU6YfPOgJA_TcPJsHFkSK_yQnE6Q8cApfx1K4UWdDP5L0WmT-XVLYRsOealrqDXMmVaA3PRPN49Y_uQqVu8kbWSuJriUemKpDaXMUumLI8qBJUCvpe3U7f8Q_o7VmNlFMVT9hztMzX0a4IXk7a1ffKuKRGes",
    price: 2100.00,
    trend: 14.2,
    grade: "BGS 10",
    status: "For Sale",
    description: "A highly coveted 'Starlight Rare' shimmering effect edition of Dark Magician Girl. Perfectly preserved centering and corners with outstanding violet tones.",
    year: 2003,
    language: "Japanese",
    finish: "Starlight Foil",
    region: "Tokyo, JP",
    seller: {
      name: "Akihabara Cards",
      rating: 4.7,
      reviewsCount: 1500,
      avatar: "https://lh3.googleusercontent.com/aida-public/AB6AXuDb-mUY2xV0wHXbkUe4jiq59nkHSHXUOUX3IdgyEWcygWFIPaG3I1quXiI-jlVTqWZD3Acbs-qqc4ngNrZYRngfTJPYc2lDZTjtyvnYmETW_-72C5sZ2GIlsHScAvV8gdin2aNQlP6vyxKL-5KtvsNa423fvClCYmRZR77rfRntqP9FrTy9ch2oy15QeP7sN_9OliR6U0IglT-sVp9EjA9wNYvVF1CZW_9VPU18GAicUcTYtSqP8Q7ovDfOIWQ8Rc5My6T0AnqhHQ4"
    },
    metrics: {
      surface: 99.1,
      corners: 100,
      edges: 98.8,
      centering: 100,
      authenticity: 100
    }
  },
  {
    id: "umbreon-vmax-alt",
    title: "Umbreon VMAX Alt Art (Moonbreon)",
    game: "pokemon",
    rarity: "ALT ART",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuB0oHnZOLJzb0arZkqZIcOqvJDF7r8wJ8uDGihCUDwNG9TXPFDm1HQwn5DHDxxU2t_SvBfaUO2uFI57URWOLr7mpAlyOI5V8cHVjnUB4rvcpd-YdrON25gz6nqWkAIhtcG9UHX3R1Brb6t1ux21JxQTzDyqHEQJilkK1IGZ5I_85U9ErMaUwtYJeGpMDql89hMaRQpMJ4YuYI9nxgy1iSm2oUy_8JthZghM9DSuQJfxVVshdaGEYH8z-hsKOxQaaLzhW3hRqylcQMc",
    price: 640.00,
    trend: 4.2,
    grade: "PSA 10",
    status: "For Sale",
    description: "The famous 'Moonbreon' from Evolving Skies. Feautures Umbreon reaching for the moon. Excellent grading score with vibrant holo textures.",
    year: 2021,
    language: "English",
    finish: "Alternate Art Holo",
    region: "Chicago, USA",
    seller: {
      name: "Lustre Verified",
      rating: 4.9,
      reviewsCount: 80,
      avatar: "https://lh3.googleusercontent.com/aida-public/AB6AXuDb-mUY2xV0wHXbkUe4jiq59nkHSHXUOUX3IdgyEWcygWFIPaG3I1quXiI-jlVTqWZD3Acbs-qqc4ngNrZYRngfTJPYc2lDZTjtyvnYmETW_-72C5sZ2GIlsHScAvV8gdin2aNQlP6vyxKL-5KtvsNa423fvClCYmRZR77rfRntqP9FrTy9ch2oy15QeP7sN_9OliR6U0IglT-sVp9EjA9wNYvVF1CZW_9VPU18GAicUcTYtSqP8Q7ovDfOIWQ8Rc5My6T0AnqhHQ4"
    },
    metrics: {
      surface: 98.0,
      corners: 97.5,
      edges: 99.0,
      centering: 96.5,
      authenticity: 99.7
    }
  },
  {
    id: "blue-eyes-white-dragon",
    title: "Blue-Eyes White Dragon 1st Edition",
    game: "yugioh",
    rarity: "ULTRA RARE",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuCF-ZnXr1S5b57VYsszafVufePVCY5pBo9Pjr_va_PTMj_cN1zaMb-mcSUyz-LE7_BAAm6ynBCKA5UTsB4VMpIphg4tPdkjPXPaZTQJzrVSuBdUeJ8LZZkbvzfKghtiD1-2WDqwammh_11bOGWnuA-rA3CT5eyfBfKFoTngmUTOeWtEi4W5Pf3nmsBgQUJhDstc7Om3KGRuhxfrDaTuMLLUERmLPoWHgPSOeGxxLGv5-kFV9G3a_TPTEdhhjTWvvoRSNOesVzy9DWI",
    price: 4100.00,
    trend: 11.3,
    grade: "PSA 9",
    status: "For Sale",
    description: "Classic first edition of Blue-Eyes White Dragon with iconic silver eye stamp. High-contrast pristine foil details that radiate high power and legacy.",
    year: 2002,
    language: "English",
    finish: "Holographic",
    region: "New York, USA",
    seller: {
      name: "Kaiba Collect",
      rating: 4.9,
      reviewsCount: 2100,
      avatar: "https://lh3.googleusercontent.com/aida-public/AB6AXuDb-mUY2xV0wHXbkUe4jiq59nkHSHXUOUX3IdgyEWcygWFIPaG3I1quXiI-jlVTqWZD3Acbs-qqc4ngNrZYRngfTJPYc2lDZTjtyvnYmETW_-72C5sZ2GIlsHScAvV8gdin2aNQlP6vyxKL-5KtvsNa423fvClCYmRZR77rfRntqP9FrTy9ch2oy15QeP7sN_9OliR6U0IglT-sVp9EjA9wNYvVF1CZW_9VPU18GAicUcTYtSqP8Q7ovDfOIWQ8Rc5My6T0AnqhHQ4"
    },
    metrics: {
      surface: 94.5,
      corners: 96.0,
      edges: 93.8,
      centering: 95.2,
      authenticity: 99.4
    }
  }
];

export const INITIAL_BINDER_CARDS: Card[] = [
  {
    id: "binder-charizard-1",
    title: "Charizard 1st Ed. Shadowless",
    game: "pokemon",
    rarity: "Holographic 1st Edition",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuCGyfV0Bm5Qa4znUysHqQH6SW6XERsXxro0M_iV9o5mSwS4a8QxhYkCT844kFFF2QB0JZMPY8mQ6ml8hZ8AhsHK3W-PxBjvQWBVzrAzmBaJg0XOppn50hg_z-ZGPpgjEU8sit8_ZPq6MfeTXclVV-DPefR45alQzGwrHWlBtKkaPjqHqiZfTWtAnj81LPuMeVBVMVqIaJjJjEbA0z5VzyHlPL5K0n7ZUcL-ar8FRn2drFvVv9mjsMqvUOm5i7_hNWr8SnWrFeYZE0o",
    price: 12400,
    trend: 12.4,
    grade: "PSA 10",
    status: "In Vault",
    description: "Charizard Base Set 1st Edition Shadowless. Authenticated and held inside secure vault reserve.",
    year: 1999,
    language: "English",
    finish: "Holographic",
    region: "Vaulted",
    seller: { name: "Me", rating: 5, reviewsCount: 0, avatar: INITIAL_PROFILE.avatar }
  },
  {
    id: "binder-lotus-2",
    title: "Black Lotus (Alpha)",
    game: "magic",
    rarity: "Alpha Edition",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuBjcvGb4c9H7qzp5N7_kUqXIS9we5iHHE-cJIG2ppRGcY8Wpuj7vTHydMWy0tsJpUlPTRLUPkUlaTYCm9E9WBWoZec4RxiV-1pBLvUcI_6w5RkAbnigfVvusZCh1LOG_IobfgpMT4qwym9yIemIeS_mzS20cjUqWUcNKwsNrEr5vMWp68e6yNAzOcLYAOwllHPO_lMGFpS7G4XVEeHtAHyGD6Wz8W6un7LVJmz_koBO8MwHgrLYkijBbgBELRZAx2fti6nWsBirCY4",
    price: 24950,
    trend: 6.8,
    grade: "BGS 9.5",
    status: "For Sale",
    description: "Extremely rare Black Lotus Alpha Edition in beautiful preservation. Offered on active market listing.",
    year: 1993,
    language: "English",
    finish: "Standard",
    region: "Me",
    seller: { name: "Me", rating: 5, reviewsCount: 0, avatar: INITIAL_PROFILE.avatar }
  },
  {
    id: "binder-umbreon-3",
    title: "Umbreon VMAX Alt Art",
    game: "pokemon",
    rarity: "Moonbreon Alternate Art",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuBZziv9Zza8corbxFekHmLSpVtc4gBzoaaENFTZOw6ntn8FWmSvreUeU6amx5DptkjIivf1sU8DXR_0eacZDsQjuBd2h20XOR1MOx_oA4pfesB-Rsxv4ISqQ9MaWMUtRARVYvBOfY8zVvzX_BczVzliZ5avLvfF9Pib-rLlrLDUm4rWDqFWiUg8hwqqJn_2dr6TCMlvJDgA406Qf94yGZGMkFHrT8lOUS64FIpQ9rpB7N-wI3M0KvAOrX9XcBe41kFZWRKxpCu0DZA",
    price: 680,
    trend: 4.2,
    grade: "RAW",
    status: "Graded",
    description: "Raw copy of Umbreon VMAX Alt Art in superb condition, recently graded.",
    year: 2021,
    language: "English",
    finish: "Foil",
    region: "Me",
    seller: { name: "Me", rating: 5, reviewsCount: 0, avatar: INITIAL_PROFILE.avatar }
  },
  {
    id: "binder-blueeyes-4",
    title: "Blue-Eyes White Dragon",
    game: "yugioh",
    rarity: "1st Edition",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuCJOLdX1GW5Ax3RmzO7qDrboNyuH9BCNiInU2Z3Y948kuHwZaQdIGUJZEu86X6ge7dEt2LYTwFJUf0Xzs9hWD9ein860KVB-uYcQrM6tdWBjOwZTcaSdB7kqnhTQXblN5qAFaSt-nE_OAEnAaq06Uohj9gmRK8NBXXd7W86weKCz-NkSJYtC72u6X4jKsDHgLfTQ1iA1_rqukCuc-q7sdZznqpmODjtk2_4lnvctQXIabjUHFnMxXBZj2-1Ink93-nDNdvhcHk_y9o",
    price: 4100,
    trend: 9.5,
    grade: "PSA 9",
    status: "In Vault",
    description: "1st Edition Blue-Eyes White Dragon with gorgeous eye stamp, safely locked in the secure Vault.",
    year: 2002,
    language: "English",
    finish: "Holographic",
    region: "Vaulted",
    seller: { name: "Me", rating: 5, reviewsCount: 0, avatar: INITIAL_PROFILE.avatar }
  }
];

export const INITIAL_TRANSACTIONS: Transaction[] = [
  {
    id: "tx-1",
    cardId: "pikachu-illustrator",
    cardTitle: "Pikachu Illustrator - Mint 10",
    cardImage: "https://lh3.googleusercontent.com/aida-public/AB6AXuCWBKDebWiZ2ojmLs6eOIpUp1lqEAUx2BPUuzww8d9W4_AyJidUbdD4yl-cbtUalnfoxy340ydwMtuaLEg3jHBr27uG4Vb1EhtrBPsN7gJNNBUJHKQUCeuz3fpXo1bkNgMj81566BHWXlG2-b6qSFCW3JloGfA56X3mS_dbpQuwZDqdTx7ac6TYv2rHgTYM5KPlEbzWuAUFct2uxUTYskzoWGy3aVJ5Z-pcclKkZ7E-EHu4RBuYhP6uk9RUddAE2pv5qAx9WiteqGg",
    price: 450000.00,
    type: "buy",
    status: "completed",
    date: "2026-06-25"
  },
  {
    id: "tx-2",
    cardId: "umbreon-vmax-alt",
    cardTitle: "Umbreon VMAX Alt Art",
    cardImage: "https://lh3.googleusercontent.com/aida-public/AB6AXuB0oHnZOLJzb0arZkqZIcOqvJDF7r8wJ8uDGihCUDwNG9TXPFDm1HQwn5DHDxxU2t_SvBfaUO2uFI57URWOLr7mpAlyOI5V8cHVjnUB4rvcpd-YdrON25gz6nqWkAIhtcG9UHX3R1Brb6t1ux21JxQTzDyqHEQJilkK1IGZ5I_85U9ErMaUwtYJeGpMDql89hMaRQpMJ4YuYI9nxgy1iSm2oUy_8JthZghM9DSuQJfxVVshdaGEYH8z-hsKOxQaaLzhW3hRqylcQMc",
    price: 584.00,
    type: "buy",
    status: "completed",
    date: "2026-06-28"
  }
];
