import type { ImageMetadata } from 'astro';

// Brand banners & real yard photography (WebP masters from Desktop visual assets)
import bannerDaleyOrganics from '../assets/images/banner-daley-organics.webp';
import bannerMerlinBlend from '../assets/images/banner-merlin-blend.webp';
import bannerMerlinPowerBlend from '../assets/images/banner-merlin-power-blend.webp';
import bannerCofLogo from '../assets/images/banner-cof-logo.webp';
import daleyYardPhoto from '../assets/images/daley-yard-photo.webp';
import aboutTractorLogo from '../assets/images/about-tractor-logo.webp';
import cameronDaleyFish from '../assets/images/cameron-daley-fish.webp';
import daleyFamilyPumpkin from '../assets/images/daley-family-pumpkin.webp';

// Custom Daley Organics product & amendment artwork (WebP masters)
import artAlfalfaMeal from '../assets/images/art-alfalfa-meal.webp';
import artDaleysMix from '../assets/images/art-daleys-mix.webp';
import artFishBoneMeal from '../assets/images/art-fish-bone-meal.webp';
import artBatGuano from '../assets/images/art-bat-guano.webp';
import artBatGuanoBloom from '../assets/images/art-bat-guano-bloom.webp';
import artBloodMeal from '../assets/images/art-blood-meal.webp';
import artBloomBlend from '../assets/images/art-bloom-blend.webp';
import artBoneMeal from '../assets/images/art-bone-meal.webp';
import artCocoCoir from '../assets/images/art-coco-coir.webp';
import artCrabMeal from '../assets/images/art-crab-meal.webp';
import artDolomiteLime from '../assets/images/art-dolomite-lime.webp';
import artFeatherMeal from '../assets/images/art-feather-meal.webp';
import artFishMeal from '../assets/images/art-fish-meal.webp';
import artGlacialRockDust from '../assets/images/art-glacial-rock-dust.webp';
import artGreensand from '../assets/images/art-greensand.webp';
import artGrowBlend from '../assets/images/art-grow-blend.webp';
import artGypsum from '../assets/images/art-gypsum.webp';
import artHumicAcid from '../assets/images/art-humic-acid.webp';
import artKelpBanner from '../assets/images/art-kelp-banner.webp';
import artKelpMeal from '../assets/images/art-kelp-meal.webp';
import artKmagTrio from '../assets/images/art-kmag-trio.webp';
import artMycorrhiza from '../assets/images/art-mycorrhiza.webp';
import artOrganicCompost from '../assets/images/art-organic-compost.webp';
import artOysterShell from '../assets/images/art-oyster-shell.webp';
import artPeatMoss from '../assets/images/art-peat-moss.webp';
import artPerlite from '../assets/images/art-perlite.webp';
import artPumice from '../assets/images/art-pumice.webp';
import artSeabirdGuano from '../assets/images/art-seabird-guano.webp';
import artShrimpMeal from '../assets/images/art-shrimp-meal.webp';
import artSoybeanMeal from '../assets/images/art-soybean-meal.webp';
import artSulfateOfPotash from '../assets/images/art-sulfate-of-potash.webp';
import artWormCastings from '../assets/images/art-worm-castings.webp';

// Existing garden & editorial photography (legacy 8+ MB PNGs aliased to WebP masters)
import batGuano from '../assets/images/bat-guano.jpg';
import rockDust from '../assets/images/rock-dust.jpg';
import kelpMeal from '../assets/images/kelp-meal.jpg';
import wormCastings from '../assets/images/worm-castings.jpg';
import farmLandscape from '../assets/images/farm-landscape.jpg';
import compostHands from '../assets/images/compost-hands.jpg';
import soilMix from '../assets/images/soil-mix.jpg';
import flowerGarden from '../assets/images/flower-garden.jpg';
import happyGardener from '../assets/images/happy-gardener.jpg';
import heroGarden from '../assets/images/hero-garden.jpg';
import tomatoGarden from '../assets/images/tomato-garden.jpg';
import fertilizerBlend from '../assets/images/fertilizer-blend.jpg';
import fishBoneMeal from '../assets/images/fish-bone-meal.jpg';

export const siteImages: Record<string, ImageMetadata> = {
  // Banners & yard photography
  'banner-daley-organics.webp': bannerDaleyOrganics,
  'banner-image.png': bannerDaleyOrganics,
  'banner-merlin-blend.webp': bannerMerlinBlend,
  'banner-merlin-power-blend.webp': bannerMerlinPowerBlend,
  'banner-cof-logo.webp': bannerCofLogo,
  'daley-yard-photo.webp': daleyYardPhoto,
  'about-tractor-logo.webp': aboutTractorLogo,
  'cameron-daley-fish.webp': cameronDaleyFish,
  'daley-family-pumpkin.webp': daleyFamilyPumpkin,

  // Optimized Desktop amendment & product art
  'art-alfalfa-meal.webp': artAlfalfaMeal,
  'art-daleys-mix.webp': artDaleysMix,
  'art-fish-bone-meal.webp': artFishBoneMeal,
  'art-bat-guano.webp': artBatGuano,
  'art-bat-guano-bloom.webp': artBatGuanoBloom,
  'art-blood-meal.webp': artBloodMeal,
  'art-bloom-blend.webp': artBloomBlend,
  'art-bone-meal.webp': artBoneMeal,
  'art-coco-coir.webp': artCocoCoir,
  'art-crab-meal.webp': artCrabMeal,
  'art-dolomite-lime.webp': artDolomiteLime,
  'art-feather-meal.webp': artFeatherMeal,
  'art-fish-meal.webp': artFishMeal,
  'art-glacial-rock-dust.webp': artGlacialRockDust,
  'art-greensand.webp': artGreensand,
  'art-grow-blend.webp': artGrowBlend,
  'art-gypsum.webp': artGypsum,
  'art-humic-acid.webp': artHumicAcid,
  'art-kelp-banner.webp': artKelpBanner,
  'art-kelp-meal.webp': artKelpMeal,
  'art-kmag-trio.webp': artKmagTrio,
  'art-mycorrhiza.webp': artMycorrhiza,
  'art-organic-compost.webp': artOrganicCompost,
  'art-oyster-shell.webp': artOysterShell,
  'art-peat-moss.webp': artPeatMoss,
  'art-perlite.webp': artPerlite,
  'art-pumice.webp': artPumice,
  'art-seabird-guano.webp': artSeabirdGuano,
  'art-shrimp-meal.webp': artShrimpMeal,
  'art-soybean-meal.webp': artSoybeanMeal,
  'art-sulfate-of-potash.webp': artSulfateOfPotash,
  'art-worm-castings.webp': artWormCastings,

  // Legacy & editorial photography keys
  'bat-guano.jpg': batGuano,
  'rock-dust.jpg': rockDust,
  'kelp-meal.jpg': kelpMeal,
  'worm-castings.jpg': wormCastings,
  'daleys-cavern.png': artBloodMeal,
  'daleys-bone-meal.png': artBoneMeal,
  'daleys-angel-of-gypsum.png': artGypsum,
  'daleys-mycorrhizal-highway.png': artMycorrhiza,
  'daleys-seabird-guano.png': artSeabirdGuano,
  'farm-landscape.jpg': farmLandscape,
  'compost-hands.jpg': compostHands,
  'soil-mix.jpg': soilMix,
  'flower-garden.jpg': flowerGarden,
  'happy-gardener.jpg': happyGardener,
  'hero-garden.jpg': heroGarden,
  'tomato-garden.jpg': tomatoGarden,
  'fertilizer-blend.jpg': fertilizerBlend,
  'fish-bone-meal.jpg': fishBoneMeal,
};

/** Descriptive, accessible alt text for every managed image asset */
export const siteImageAlts: Record<string, string> = {
  'banner-daley-organics.webp':
    'Daley Organics brand banner showcasing living organic soil blends and 25-ingredient complete fertilizers crafted in Grants Pass, Oregon',
  'banner-merlin-blend.webp':
    'Merlin Blend organic bulk garden and landscape soil banner from Daley Organics in Merlin and Grants Pass, Oregon',
  'banner-merlin-power-blend.webp':
    'Merlin Power Blend supercharged organic landscape soil with complete organic fertilizer from Daley Organics',
  'banner-cof-logo.webp':
    'Daley Organics Complete Organic Fertilizer 25-ingredient living soil formula brand artwork',
  'daley-yard-photo.webp':
    'Daley Organics bulk organic soil yard and hopper loading area on Monument Drive in Grants Pass, Oregon',
  'about-tractor-logo.webp':
    'Daley Organics Premium Potting Soil tractor loader and four-leaf clover shield emblem representing our Grants Pass, Oregon soil yard',
  'cameron-daley-fish.webp':
    'Cameron Daley, founder of Daley Organics in Grants Pass, Oregon, holding a wild Rogue River salmon along the riverbank',
  'daley-family-pumpkin.webp':
    'Cameron Daley’s wife and young son carving an heirloom autumn pumpkin together at home in Southern Oregon',
  'art-daleys-mix.webp':
    "Daley's Mix Flagship Premium Soil Blend illustrated emblem featuring bat guano, marine fish nutrition, mycorrhizal fungi, living roots, and earthworm castings",
  'art-fish-bone-meal.webp':
    'Daley Organics Fish Bone Meal illustrated artwork featuring an eagle and fish in business suits representing marine phosphorus and calcium soil nutrition',
  'art-alfalfa-meal.webp':
    'Alfalfa meal organic soil amendment rich in triacontanol natural plant growth stimulant for soil microbes',
  'art-bat-guano.webp':
    'High-nitrogen bat guano organic fertilizer amendment used in Daley Organics living soil blends',
  'art-bat-guano-bloom.webp':
    'High-phosphorus bat guano organic bloom fertilizer for flowering and fruiting crops',
  'art-blood-meal.webp':
    'Organic blood meal fast-release nitrogen soil amendment for leafy vegetative growth',
  'art-bloom-blend.webp':
    'Daley Organics Bloom Blend 2-7-7 complete organic fertilizer artwork for abundant flowering and fruiting',
  'art-bone-meal.webp':
    'Organic bone meal slow-release phosphorus and calcium amendment for deep root development',
  'art-coco-coir.webp':
    'Daley Organics Coco Coir coconut fiber artwork showcasing high-compression organic coir bricks for soil water retention and root aeration',
  'art-crab-meal.webp':
    'Organic crab meal soil amendment rich in chitin and calcium for natural pest defense and microbial vigor',
  'art-dolomite-lime.webp':
    'Dolomite lime organic calcium and magnesium amendment for pH balancing in Southern Oregon soils',
  'art-feather-meal.webp':
    'Feather meal 4-month slow-release organic nitrogen amendment artwork for sustained plant nutrition',
  'art-fish-meal.webp':
    'Organic fish meal ocean nitrogen and amino acid amendment for early-season garden growth',
  'art-glacial-rock-dust.webp':
    'Glacial rock dust broad-spectrum trace mineral amendment for remineralizing garden soil',
  'art-greensand.webp':
    'Ancient ocean-bed greensand glauconite mineral amendment for potassium, iron, and moisture retention',
  'art-grow-blend.webp':
    'Daley Organics Grow Blend 5-4-2 25-ingredient complete organic fertilizer artwork',
  'art-gypsum.webp':
    'Organic agricultural gypsum calcium sulfate amendment that breaks up compacted clay soils without raising pH',
  'art-humic-acid.webp':
    'Leonardite humic acid soil conditioner that increases Cation Exchange Capacity and nutrient uptake',
  'art-kelp-banner.webp':
    'Cold-water Atlantic kelp meal banner highlighting 60+ marine trace minerals and natural plant hormones',
  'art-kelp-meal.webp':
    'Organic kelp meal marine trace mineral and cytokinin biostimulant for resilient crops',
  'art-kmag-trio.webp':
    'K-Mag langbeinite triple-mineral organic amendment supplying potassium, magnesium, and sulfur',
  'art-mycorrhiza.webp':
    'Mycorrhizal fungal highway artwork illustrating beneficial hyphae connecting plant roots to soil minerals',
  'art-organic-compost.webp':
    'Daley Organics rich dark multi-ingredient organic compost teeming with beneficial soil microbes',
  'art-oyster-shell.webp':
    'Crushed oyster shell flour slow-release calcium carbonate amendment for gentle soil pH buffering',
  'art-peat-moss.webp':
    'Sphagnum peat moss organic growing medium providing moisture retention and root-zone structure',
  'art-perlite.webp':
    'Horticultural perlite expanded volcanic glass improving container and raised-bed drainage and oxygen flow',
  'art-pumice.webp':
    'Porous Oregon volcanic pumice aggregate providing permanent soil aeration and trace mineral release',
  'art-seabird-guano.webp':
    'Organic seabird guano phosphorus and calcium amendment for strong flower and fruit formation',
  'art-shrimp-meal.webp':
    'Organic shrimp meal chitin and trace mineral soil amendment feeding beneficial soil biology',
  'art-soybean-meal.webp':
    'Organic soybean meal balanced plant-based slow-release nitrogen fertilizer for garden beds',
  'art-sulfate-of-potash.webp':
    'Organic sulfate of potash potassium and sulfur amendment for fruit flavor, BRIX, and drought tolerance',
  'art-worm-castings.webp':
    "Daley's Black Gold organic earthworm castings rich in humic acids, enzymes, and living microbes",
  'hero-garden.jpg':
    'Lush organic vegetable and flower garden flourishing in rich living soil in Southern Oregon',
  'soil-mix.jpg':
    "Close-up of Daley's Mix dark aerated organic growing media with pumice, perlite, coco fiber, and compost",
  'compost-hands.jpg':
    'Grower holding rich dark organic compost teeming with living soil microbes in Grants Pass, Oregon',
  'farm-landscape.jpg':
    'Rogue Valley organic farm and garden landscape in Southern Oregon',
  'tomato-garden.jpg':
    'Vine-ripened heirloom organic tomatoes thriving in living amended garden beds',
  'flower-garden.jpg':
    'Vibrant organic flower garden blooming in nutrient-dense Southern Oregon soil',
  'happy-gardener.jpg':
    'Local Rogue Valley gardener harvesting fresh organic produce from raised beds',
  'fertilizer-blend.jpg':
    'Organic granular fertilizer blend combining marine, mineral, and plant-based soil amendments',
  'fish-bone-meal.jpg':
    'Organic fish bone meal providing slow-release marine phosphorus and calcium for blooming plants',
};

/** Resolve best custom artwork for a blog slug, falling back cleanly to frontmatter image */
export const blogSlugImageMap: Record<string, string> = {
  'alfalfa-meal-triacontanol': 'art-alfalfa-meal.webp',
  'bat-guano-cave-fertilizer': 'art-bat-guano.webp',
  'blood-meal-blood-money': 'art-blood-meal.webp',
  'bone-meal-the-bone-business': 'art-bone-meal.webp',
  'coco-coir-sustainable-alternative': 'art-coco-coir.webp',
  'composting-science-soil-biology': 'art-organic-compost.webp',
  'crab-meal-chitin-pest-defense': 'art-crab-meal.webp',
  'dolomite-lime-calcium-magnesium': 'art-dolomite-lime.webp',
  'feather-meal-slow-nitrogen': 'art-feather-meal.webp',
  'fish-bone-meal-phosphorus': 'art-fish-bone-meal.webp',
  'fish-meal-nitrogen-ocean': 'art-fish-meal.webp',
  'glacial-rock-dust-remineralize': 'art-glacial-rock-dust.webp',
  'greensand-ancient-seabed': 'art-greensand.webp',
  'gypsums-great-transformation': 'art-gypsum.webp',
  'humic-acids-leonardite-soil': 'art-humic-acid.webp',
  'k-mag-langbeinite-triple-mineral': 'art-kmag-trio.webp',
  'kelp-meal-ocean-nutrition': 'art-kelp-meal.webp',
  'mycorrhizal-network': 'art-mycorrhiza.webp',
  'oyster-shell-calcium-ph': 'art-oyster-shell.webp',
  'peat-moss-ancient-carbon': 'art-peat-moss.webp',
  'perlite-volcanic-glass-drainage': 'art-perlite.webp',
  'pumice-porous-rock-soil': 'art-pumice.webp',
  'shrimp-meal-trace-minerals': 'art-shrimp-meal.webp',
  'soybean-meal-balanced-nitrogen': 'art-soybean-meal.webp',
  'the-guano-wars': 'art-seabird-guano.webp',
  'understanding-npk': 'banner-cof-logo.webp',
  'worm-castings-black-gold': 'art-worm-castings.webp',
};

export function resolveBlogImage(slug: string, frontmatterImage: string): { key: string; meta: ImageMetadata; alt: string } {
  const key = blogSlugImageMap[slug] ?? frontmatterImage;
  const meta = siteImages[key] ?? siteImages[frontmatterImage] ?? heroGarden;
  const alt = siteImageAlts[key] ?? siteImageAlts[frontmatterImage] ?? `Daley Organics guide illustration for ${slug.replace(/-/g, ' ')}`;
  return { key, meta, alt };
}
