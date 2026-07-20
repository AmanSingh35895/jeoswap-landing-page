type EarlyAccessPerk = {
  title: string;
  description: string;
  icon: "bolt" | "verified" | "discount";
  tone?: "dark";
};

export const earlyAccessHero = {
  badge: "VIP Access",
  title: "Be the First to",
  highlight: "Upgrade",
  description:
    "Transform your energy experience. Join our VIP list to get exclusive early access to our next-generation Lithium Batteries, Smart Inverters, and Ultra-efficient BLDC Fans.",
  waitlistCount: "4,500+",
  waitlistLabel: "Customers already on the list",
  people: [
    {
      src: "https://lh3.googleusercontent.com/aida-public/AB6AXuAsumXceRKwrn2q12zyDdPbWo_jk1XgE02VESeXP8McdFd0OExLXqJiUzGkkUNEhXmnRuCia9weMKvz9vHl-KaXQUalVsbLt0TbFx_4Yw4yN6WRjAuCpyaP7yEout-Rkppk7FH2_fkSoLjRA-ywMYFOmz-_K7E2gaLc20eMVROTyvA9CJO5MCmjRs6ic94AmOKDmEHS-mFbp_bj27XlRgWIfVPUjNgcVnUeUvJffnvkq3YGehSRleIG2LM_6nhQdF8KTqVOXa5kHf8",
      alt: "Portrait of a young man smiling in a professional studio setting with neutral lighting",
    },
    {
      src: "https://lh3.googleusercontent.com/aida-public/AB6AXuD4Mgh-WfVtfiENDvg3qcRyEkfK5E5UeWpWJ6hhAZbk0EsSmx6C8eYaTYlyhv0Vk57-bnYAgdFr6yuG10BeEmZSsxlSGBKSzfm6qY-gDcJXV0sl1u0lBJnUXDnJg6Byg9ccJGNWAgTZAX8umu4wnESFhPObK5NRCW_Op41qgtjPGLPZU91R18KzBvUj2pFW7lHYo4tmfvLTqrBxEqLPhao6A2olZ0ppk2op048ua5FjmmRxk5UhlV0bli7tWQsFt1xaH3isyAI7Ljo",
      alt: "Portrait of a confident woman with professional business attire in soft outdoor lighting",
    },
    {
      src: "https://lh3.googleusercontent.com/aida-public/AB6AXuDIaik5b7SAwDe-vJWAMYEulEysG-b27hWAD2ixbxAJnz357eVpRQsU8gnNUjJSWAxdTFNvGopyz1mrI3OE7EbDJQNLJHBq-bYUNNbzOz0-fJK_erfRYdcsjB1gWHTayC5wEj7wH3IKmjksDkkF9lyaXhzZsTrr9jfTjoqwA-SuppXxWoG7baNK08a8IOLuZXq_ywX5KMJs8zgtAglwRuSd8-rZAsOk4uC-xns5SyAOotZ_gzTQT9b5Lj705_GTI_p_7KTmraUNqac",
      alt: "Headshot of a middle aged man with glasses and friendly expression in an office environment",
    },
  ],
};

export const earlyAccessPerks: EarlyAccessPerk[] = [
  {
    title: "Priority Delivery",
    description:
      "Skip the queue on our newest product drops. Early adopters get their orders shipped first before general availability.",
    icon: "bolt",
  },
  {
    title: "Founding Member",
    description:
      'Receive a unique digital badge. Unlock "Founding Member" status for priority customer support for life.',
    icon: "verified",
    tone: "dark",
  },
  {
    title: "Exclusive Discounts",
    description:
      "Enjoy 15% off your first purchase from the store, plus exclusive early access to seasonal sales.",
    icon: "discount",
  },
];

export const rolloutStats = [
  { value: "Q3 2026", label: "Store Launch", accent: "primary" },
  { value: "4", label: "Smart Products", accent: "secondary" },
  { value: "Top 5%", label: "Waitlist Slot", accent: "primary" },
] as const;
