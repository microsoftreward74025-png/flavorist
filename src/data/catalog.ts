import parathaRollImg from '@/src/assets/images/item_paratha_roll_1796315637240.jpg';
import friedWingsImg from '@/src/assets/images/item_fried_wings_1796315636743.jpg';
import { CartItem, CustomerRecord, DealOffer, MenuItem, OrderRecord, ReviewItem } from '../types/flavorist';

export const BRAND_IMAGES = {
  logo: 'https://lh3.googleusercontent.com/aida/ALJJyrAfdLvCkWUwX2kq-9UMdj8ZGVlmBtPjNBxIARFw2LUC27jO1a50YBg8JsoXkMTJMhdROKsZXd4hXJZZgaA9rutNqVq2R_oMaZW3rRt7cNXsj5jMMG0PLAJIFQutQedWnnBZ2k3OhZkmB2TEhPSJxyqN2pXBxPMlZ0eoKQdbI0bP-dSEiFt8OWEvk3RfkopNdWcG_DXtfVfCw7c8d7vf1ohWsb0jGrLEX5Y4EVpeAgbgVcUXq9Y',
  heroFeast: 'https://lh3.googleusercontent.com/aida/ALJJyrBLaZdVH2qLrscCmo8e6LBceqK7ug9ZcKNQG_r0A2KtJEMlWE95tMrORLcZV1K3TG7KDY1IWgRovYp6vPJRq8m30y7MeQp71kYjzVopwRfAUECipC86mv86f2ZzIS3-GSfAOAd5bHchvhDXjt9xR0ujCunTuN6xHE1dUSEpuGiZEcmOjoHNvlliZhFJk-iPOGiotkKbXF3bm19G4UmqWVuiVyognEeKtsFBuSdHXUAP1P7s6vw',
  dealZingerCombo: 'https://lh3.googleusercontent.com/aida/ALJJyrAmbunyl3vQSLiF4ljrx3DnE-E9hLFSu81TMsGGh2PxkY7E9y2Lzq0xkmXUTMW11ZLCRATOv8a6yBwlNhbKjpp9nBlXB-kiqMvoU-aXcsEWONRZ09BHdnjGPY7ft5X4j2MHpoqR20x-YSSU4cRH9XnMERgMdmCUUCXkysWK7hbipaX9uJS_5dMyEYGIeYC3bKTfZCEP0Kc6YH63-9dNKCmSaH0dUH9FvFNHNvRoJ8Lyn5qbyPNXK42RSn0Iuw',
  zingerBurger: 'https://lh3.googleusercontent.com/aida/ALJJyrCfc8PDcJ222JzeHQSaviZgqHnxz52T_KZNj3bP8WKvBjSGwJcviRUtKaLYsuNt768UVkApUP105m04DsCQGPxVYcDXikD3MXWg2EDUvU9GJPcMoQytMulxV2-tcGkaD5xoDo-TKMuAJ9ZV8MgzffED_zkFvN83JvpLuGyVTzt3ytX4L-MPaNERBS3AdQoQ43nLH75vEdj3OuYg3jpvHkjNuFrWWvI01e0OkgNvNZvRxSwUTxKyYgBa2587LxE',
  zingerCheeseBurger: 'https://lh3.googleusercontent.com/aida/ALJJyrDn5UXoksoSIr13DXxHS3YRwC9TO7cubvB59qhG7f58l3XFOMEy561C-3VX5xF5tWHrRY88NMJ2C13IQ75v85NnZadSEp1KRYq3gpgOIlcNr-lsKXL1c_OLgwIeClHg7HOfl0IdkvOgJdiVlPOWs5N_jyW2L1iQpsxLXBpela0UUsUNRAUysLLHa0mXQNtoIqzmAD2Cdzhl45rY8X-JztPRKvPGPcXQG19FD2kEfUvYuxxg15XAbHre3i-Ph4vOSYfqhNw-',
  chickenCheeseShawarma: 'https://lh3.googleusercontent.com/aida/ALJJyrA_rQ5P6hAd1zwWv5FsMNNA_KS85oRk5DnnUWS2L6lzmy3lisYHWtF_MeIj8kz_8jCfM6qwYTFY2nZbT2uN8Ki0BZCzuc0N0gtOUAY3hMbDbEqFbCRLc61Gscr-GpElZak6pK42J4n04jskFFtN4AqnKumO9FtrcvuDHh7iOKqIKhJ2WAq0XWP44Sivi_KDZzUdpfyorw8Pj6P_GRUrsvjl7vORxzhkgUjdwEMN3QUT-83xUjEuTcJpUPcBpj0Gibr_5zRC-U7l',
  loadedFries: 'https://lh3.googleusercontent.com/aida/ALJJyrAr8EfFpdSeVPqVi8FK0U8bmjOWAa7j5g6KnD_2d0b2Hxg3_uZL8Drz6PhUUUEmpeZh6xNW8QiARkE2zUHu-ic2hVMxz4lrHlcRIGIK93635NbtqwC8K77yaWFMyTenippd8RBPm-dFeFdoHiRpm8BBEzokDYWpuKrw9M8VAIqjN7BFAdup-re5b8R4G_9Aam_cakuWbOMRdty0wml3V_5jhC7KIA4xhTzi6_i7mBfud5ib2mzK4txyHMePVw',
  malaiBotiPizza: 'https://lh3.googleusercontent.com/aida/ALJJyrCGzOUs6nWS71zFz5-aMBGRgaqcJ4nfrVTtPS2CmHfz_CfrowzLxRhil_5MojF5v1McwA5OYFQVD0BRrGBq61cKWTJuXIh15VaKDxcpL4B_bFlur9dllqm9uh6FNHNVsKcADQA9WB6H1WI-vpXeGHAYvyp3OziAW5_b5oWRva_cfjxo8er2yQoRiWALGtDKfApcUjybFULs5HOFeAndCxT06T476ek-90KZfnA-WKM-p554h8o0sz1vWuFx-t-LckI',
  chickenTikkaPizza: 'https://lh3.googleusercontent.com/aida/ALJJyrBzTP0pUcY63YfxRDhjGxGTWGAqYY7QN7BttwqRvweYQaFLWD84hmmAhypnAvJdwO_vqaNZrwp9SH3ERkTvyvqtA6v97ztkj3xXYBPWtCYVg0PHL9hwG2KnKHdz6SHD2tfqa21UbQ6b3AQFApbUqVQ0LGmglkrhCPEzZ9ElqIi3Gc1-4eL8oVo_5A47btTEOm95wDVR--scXFJ7JvuZkUF3Cl_vCNqde86xwyNOp2bOIkDBuClT7_Ha75ofmxnzj2ua_jY',
  stuffedCrustPizza: 'https://lh3.googleusercontent.com/aida/ALJJyrBFQm97n7G7vkq-Ci834VSSLdAldh7cFQvTHBx6WvQK38aRYLpju9lHdMKe328vqrqlKbSN6kyMRoualUi2yH6utBezUYlTHo9PamFYq6cGqqh1CkL8FEEitWQCDEz1F4N_ODVSFFlHfdsYrlKrJodBxtg4bX8xFZS7S6vv0-8ETZJIuHazevo9Wmm92DoMPa7jClNaKxMSHcpQ3suYFF-htsdSxLdapz-xzdIR9hbsE1MStfmwonAG-bOYSIDMMSkRIQI',
  shopFront: 'https://lh3.googleusercontent.com/aida/ALJJyrAOBHxAFIGh-GP4_gk8s3gb675DTE19LGnb2lIb6NKjknO7sSdLGI4Zz6QD8EW8KGc6mT2MN97SADSrWr5zVZbLXx4guYtO53mgQrt9UnAI5lrRVcrcEx1j4qa_KUuP2wPK4sq4M68LkQiqP9SUbwSqbgBiheKQ68c9WSyITePAaNmnOYB5zinGybroviYQZD7pOq9KRTDQnU3w1vGE9N1fPisx8gvNXXntRyKogCa-Kuir0Zc',
  parathaRoll: parathaRollImg,
  friedWings: friedWingsImg,
};

export const HERO_SLIDES = [
  {
    src: BRAND_IMAGES.heroFeast,
    alt: 'Zinger Burger and Pizza Feast',
  },
  {
    src: BRAND_IMAGES.malaiBotiPizza,
    alt: 'Malai Boti Pizza',
  },
  {
    src: BRAND_IMAGES.dealZingerCombo,
    alt: 'Zinger Deal No:1',
  },
];

export const PIZZA_GALLERY_THUMBS = [
  { src: BRAND_IMAGES.malaiBotiPizza, alt: 'Malai Boti Pizza' },
  { src: BRAND_IMAGES.chickenTikkaPizza, alt: 'Chicken Tikka Pizza' },
  { src: BRAND_IMAGES.stuffedCrustPizza, alt: 'Stuffed Crust Pizza' },
  { src: BRAND_IMAGES.heroFeast, alt: 'Flavorist Pizza Feast' },
];

export const INITIAL_CATALOG: MenuItem[] = [
  // PIZZA — Classic / Regular (S: 500, M: 1000, L: 1400)
  {
    id: 'chicken-tikka',
    name: 'Chicken Tikka',
    cat: 'pizza',
    img: BRAND_IMAGES.chickenTikkaPizza,
    prices: { S: 500, M: 1000, L: 1400 },
    desc: 'Smoky chicken tikka chunks with mozzarella cheese.',
    available: true,
  },
  {
    id: 'chicken-fajita',
    name: 'Chicken Fajita',
    cat: 'pizza',
    img: BRAND_IMAGES.chickenTikkaPizza,
    prices: { S: 500, M: 1000, L: 1400 },
    desc: 'Spiced fajita chicken, bell peppers, and onions.',
    available: true,
  },
  {
    id: 'chicken-supreme',
    name: 'Chicken Supreme',
    cat: 'pizza',
    img: BRAND_IMAGES.chickenTikkaPizza,
    prices: { S: 500, M: 1000, L: 1400 },
    desc: 'Loaded chicken, olives, capsicum, and rich cheese.',
    available: true,
  },
  {
    id: 'veggie-lover',
    name: 'Veggie Lover',
    cat: 'pizza',
    img: BRAND_IMAGES.chickenTikkaPizza,
    prices: { S: 500, M: 1000, L: 1400 },
    desc: 'Fresh garden vegetables over signature pizza sauce.',
    available: true,
  },
  {
    id: 'cheese-lover',
    name: 'Cheese Lover',
    cat: 'pizza',
    img: BRAND_IMAGES.malaiBotiPizza,
    prices: { S: 500, M: 1000, L: 1400 },
    desc: 'Extra mozzarella and cheddar blend baked golden.',
    available: true,
  },
  // PIZZA — Special & Stuffed Crust
  {
    id: 'malai-boti',
    name: 'Malai Boti',
    cat: 'pizza',
    img: BRAND_IMAGES.malaiBotiPizza,
    prices: { S: 600, M: 1100, L: 1500 },
    desc: 'Creamy malai boti chicken chunks, mild green chilies, and rich bubbling mozzarella.',
    available: true,
  },
  {
    id: 'seekh-killer-kabab',
    name: 'Seekh Killer Kabab',
    cat: 'pizza',
    img: BRAND_IMAGES.stuffedCrustPizza,
    prices: { M: 1100, L: 1500 },
    desc: 'Seekh kabab topping with spiced sauce and mozzarella.',
    available: true,
  },
  {
    id: 'crown-crust',
    name: 'Crown Crust',
    cat: 'pizza',
    img: BRAND_IMAGES.stuffedCrustPizza,
    prices: { M: 1200, L: 1600 },
    desc: 'Signature crown crust packed with savory bites and cheese.',
    available: true,
  },
  {
    id: 'cheese-stuffed-crust',
    name: 'Cheese Stuffed Crust',
    cat: 'pizza',
    img: BRAND_IMAGES.stuffedCrustPizza,
    prices: { M: 1200, L: 1600 },
    desc: 'Golden crust stuffed with melted mozzarella cheese.',
    available: true,
  },
  {
    id: 'kabab-stuffed-crust',
    name: 'Kabab Stuffed Crust',
    cat: 'pizza',
    img: BRAND_IMAGES.stuffedCrustPizza,
    prices: { M: 1200, L: 1600 },
    desc: 'Flavorful kabab stuffed inside a crispy crust.',
    available: true,
  },
  {
    id: 'flavorist-special',
    name: 'Flavorist Special',
    cat: 'pizza',
    img: BRAND_IMAGES.malaiBotiPizza,
    prices: { M: 1200, L: 1600 },
    desc: 'House special loaded pizza with signature sauces.',
    available: true,
  },
  // BURGERS
  {
    id: 'zinger-burger',
    name: 'Zinger Burger',
    cat: 'burgers',
    img: BRAND_IMAGES.zingerBurger,
    prices: { base: 370 },
    desc: 'Crispy golden chicken fillet with lettuce and mayo.',
    available: true,
  },
  {
    id: 'zinger-cheese-burger',
    name: 'Zinger Cheese Burger',
    cat: 'burgers',
    img: BRAND_IMAGES.zingerCheeseBurger,
    prices: { base: 450 },
    desc: 'Crispy zinger fillet topped with melted cheese.',
    available: true,
  },
  {
    id: 'patty-burger',
    name: 'Patty Burger',
    cat: 'burgers',
    img: BRAND_IMAGES.zingerBurger,
    prices: { base: 300 },
    desc: 'Classic tender chicken patty in a toasted bun.',
    available: true,
  },
  {
    id: 'beef-burger',
    name: 'Beef Burger',
    cat: 'burgers',
    img: BRAND_IMAGES.zingerCheeseBurger,
    prices: { base: 500 },
    desc: 'Juicy grilled beef patty with house sauce.',
    available: true,
  },
  {
    id: 'shami-burger',
    name: 'Shami Burger',
    cat: 'burgers',
    img: BRAND_IMAGES.zingerBurger,
    prices: { base: 250 },
    desc: 'Traditional spiced shami kabab burger.',
    available: true,
  },
  {
    id: 'zinger-deal-no-1',
    name: 'Zinger Deal No:1',
    cat: 'burgers',
    isDeal: true,
    img: BRAND_IMAGES.dealZingerCombo,
    prices: { base: 550 },
    desc: 'Zinger Burger + Fries + Next Coke.',
    included: ['Zinger Burger', 'Fries', 'Next Coke'],
    available: true,
  },
  // SHAWARMA
  {
    id: 'chicken-shawarma',
    name: 'Chicken Shawarma',
    cat: 'shawarma',
    img: BRAND_IMAGES.chickenCheeseShawarma,
    prices: { base: 270 },
    desc: 'Spiced grilled chicken wrapped in warm pita.',
    available: true,
  },
  {
    id: 'chicken-cheese-shawarma',
    name: 'Chicken Cheese Shawarma',
    cat: 'shawarma',
    img: BRAND_IMAGES.chickenCheeseShawarma,
    prices: { base: 350 },
    desc: 'Grilled chicken shawarma with melted cheese.',
    available: true,
  },
  {
    id: 'chicken-paratha-roll',
    name: 'Chicken Paratha Roll',
    cat: 'shawarma',
    img: BRAND_IMAGES.parathaRoll,
    prices: { base: 350 },
    desc: 'Flaky paratha rolled with smoky chicken and sauce.',
    available: true,
  },
  {
    id: 'zinger-shawarma',
    name: 'Zinger Shawarma',
    cat: 'shawarma',
    img: BRAND_IMAGES.chickenCheeseShawarma,
    prices: { base: 350 },
    desc: 'Crispy zinger strips wrapped in warm shawarma bread.',
    available: true,
  },
  {
    id: 'shawarma-platter',
    name: 'Shawarma Platter',
    cat: 'shawarma',
    img: BRAND_IMAGES.chickenCheeseShawarma,
    prices: { base: 550 },
    desc: 'Generous platter with chicken, pita, salad, and dips.',
    available: true,
  },
  {
    id: 'chicken-wrap',
    name: 'Chicken Wrap',
    cat: 'shawarma',
    img: BRAND_IMAGES.parathaRoll,
    prices: { base: 400 },
    desc: 'Toasted tortilla wrap filled with seasoned chicken.',
    available: true,
  },
  {
    id: 'chicken-cheese-wrap',
    name: 'Chicken Cheese Wrap',
    cat: 'shawarma',
    img: BRAND_IMAGES.parathaRoll,
    prices: { base: 470 },
    desc: 'Toasted tortilla wrap with chicken and melted cheese.',
    available: true,
  },
  {
    id: 'chicken-tikka-sandwich',
    name: 'Chicken Tikka Sandwich',
    cat: 'shawarma',
    img: BRAND_IMAGES.chickenCheeseShawarma,
    prices: { base: 450 },
    desc: 'Grilled chicken tikka sandwich served hot.',
    available: true,
  },
  // FRIED ITEMS
  {
    id: 'plain-masala-fries',
    name: 'Plain/Masala Fries',
    cat: 'fried',
    img: BRAND_IMAGES.loadedFries,
    prices: { base: 150 },
    desc: 'Crispy golden fries, plain or masala dusted.',
    available: true,
  },
  {
    id: 'loaded-fries',
    name: 'Loaded Fries',
    cat: 'fried',
    img: BRAND_IMAGES.loadedFries,
    prices: { S: 400, L: 550 },
    desc: 'Crispy fries topped with cheese sauce and chicken.',
    available: true,
  },
  {
    id: 'nuggets-5pcs',
    name: 'Nuggets 5pcs with Dip',
    cat: 'fried',
    img: BRAND_IMAGES.friedWings,
    prices: { base: 300 },
    desc: '5 golden crispy chicken nuggets served with dip.',
    available: true,
  },
  {
    id: 'fried-wings-5pcs',
    name: 'Fried Wings 5pcs with Dip',
    cat: 'fried',
    img: BRAND_IMAGES.friedWings,
    prices: { base: 400 },
    desc: '5 crunchy spiced fried wings served with dip.',
    available: true,
  },
  {
    id: 'fried-chicken-2pcs',
    name: 'Fried Chicken 2pcs with Dip',
    cat: 'fried',
    img: BRAND_IMAGES.friedWings,
    prices: { base: 450 },
    desc: '2 pieces of crispy fried chicken served with dip.',
    available: true,
  },
  {
    id: 'garlic-mayo-dip',
    name: 'Garlic Mayo / Thousand Dip',
    cat: 'fried',
    img: BRAND_IMAGES.loadedFries,
    prices: { base: 50 },
    desc: 'Signature Garlic Mayo or Thousand Island dipping sauce.',
    available: true,
  },
];

export const INITIAL_CART: CartItem[] = [
  {
    id: 'seed-1',
    name: 'Zinger Deal No:1',
    size: '',
    extras: [],
    price: 550,
    qty: 1,
    img: BRAND_IMAGES.dealZingerCombo,
  },
  {
    id: 'seed-2',
    name: 'Chicken Cheese Shawarma',
    size: '',
    extras: [],
    price: 350,
    qty: 1,
    img: BRAND_IMAGES.chickenCheeseShawarma,
  },
];

export const POPULAR_ITEM_NAMES = [
  'Zinger Burger',
  'Zinger Cheese Burger',
  'Chicken Cheese Shawarma',
  'Loaded Fries',
  'Malai Boti',
];

export const REVIEWS: ReviewItem[] = [
  {
    quote:
      '"Zinger Deal No:1 is unbeatable for Rs. 550. Crispy chicken and hot fries arrived right on time in AA Block."',
    author: 'Hamza Tariq · Canal Gardens',
  },
  {
    quote:
      '"The Kabab Stuffed Crust is loaded with cheese and flavor. Our go-to family dinner spot every weekend."',
    author: 'Ayesha Siddiqui · Bahria Town',
  },
  {
    quote:
      '"Chicken Cheese Shawarma and Loaded Fries never miss. Super friendly staff and Free Home Delivery in Canal Gardens."',
    author: 'Bilal Mahmood · AA Block',
  },
];

export const INITIAL_ORDERS: OrderRecord[] = [
  {
    id: '#FLV-1048',
    customer: 'Usman Raza',
    phone: '0301 4455667',
    mode: 'delivery',
    address: 'House 42, Street 4, AA Block, Canal Gardens, Lahore',
    area: 'Canal Gardens',
    paymentMethod: 'Cash on Delivery',
    itemsSummary: 'Zinger Deal No:1 (x1), Chicken Cheese Shawarma (x1), Garlic Mayo Dip (x1)',
    total: 950,
    status: 'New',
    createdAt: 'Just now',
  },
  {
    id: '#FLV-1047',
    customer: 'Ayesha Siddiqui',
    phone: '0321 8899001',
    mode: 'delivery',
    address: 'Block C, Sector B, Bahria Town, Lahore',
    area: 'Other Area',
    paymentMethod: 'Online Payment',
    itemsSummary: 'Kabab Stuffed Crust (L), Loaded Fries (L)',
    total: 2150,
    status: 'Preparing',
    createdAt: '18 mins ago',
  },
];

export const INITIAL_CUSTOMERS: CustomerRecord[] = [
  {
    id: 'cust-1',
    name: 'Usman Raza',
    phone: '0301 4455667',
    ordersCount: 6,
    area: 'Canal Gardens',
  },
  {
    id: 'cust-2',
    name: 'Ayesha Siddiqui',
    phone: '0321 8899001',
    ordersCount: 4,
    area: 'Bahria Town',
  },
];

export const INITIAL_OFFERS: DealOffer[] = [
  {
    id: 'offer-1',
    title: 'Zinger Deal No:1',
    subtitle: 'Zinger Burger + Fries + Next Coke',
    price: 550,
    active: true,
    productName: 'Zinger Deal No:1',
  },
];

export const WEEKLY_SALES = [
  { day: 'Mon', heightClass: 'h-1/2', amount: 11200, peak: false },
  { day: 'Tue', heightClass: 'h-3/5', amount: 13400, peak: false },
  { day: 'Wed', heightClass: 'h-2/3', amount: 14800, peak: false },
  { day: 'Thu', heightClass: 'h-3/4', amount: 16200, peak: false },
  { day: 'Fri', heightClass: 'h-5/6', amount: 19800, peak: false },
  { day: 'Sat', heightClass: 'h-full', amount: 24500, peak: true },
  { day: 'Sun', heightClass: 'h-4/5', amount: 18450, peak: false },
];

export function getDisplayPrice(item: MenuItem): string {
  if (item.prices.base !== undefined) {
    return `Rs. ${item.prices.base}`;
  }
  const first = item.prices.S ?? item.prices.M ?? item.prices.L ?? 0;
  return `From Rs. ${first}`;
}
