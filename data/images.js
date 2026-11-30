// All image links live here. Swap any link for your own file later (e.g. "/images/hero-house.jpg").
// Pexels photos are free to use. If a link breaks, the page shows a colored fallback instead.
const px = (id, w = 1600) => `https://images.pexels.com/photos/${id}/pexels-photo-${id}.jpeg?auto=compress&cs=tinysrgb&w=${w}`;

export const images = {
  hero: { src: px(106399), alt: "Two-story house with lit windows at dusk" },
  modules: {
    properties: { src: px(13458422) },    // apartment building at golden hour
    datamap: { src: px(2537599) },         // aerial / city view placeholder (swap for /images/modules/datamap.jpg anytime)
    market: { src: px(2467168) },          // modern skyscraper
    compare: { src: px(6421786) },         // modern apartment building
    affordability: { src: px(1396122) },  // residential home placeholder (swap for /images/modules/affordability.jpg anytime)
  },
};

// Photos for the area map tiles (illustrative only, not the real areas)
export const areaPhotos = {
  gulshan: px(186077, 500), banani: px(1396122, 500), baridhara: px(1396132, 500), uttara: px(13458422, 500),
  dhanmondi: px(4906392, 500), mohammadpur: px(4906398, 500), mirpur: px(6421786, 500), bashundhara: px(2467169, 500),
  motijheel: px(2537599, 500), badda: px(9386723, 500), mohakhali: px(10341301, 500), jatrabari: px(164558, 500),
};