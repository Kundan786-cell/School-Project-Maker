/**
 * Curated topic keywords and domain synonyms per published project ID.
 * Kept strictly scoped to relevant school science, math, and social-science topics
 * so searches remain accurate without matching unrelated projects.
 */
export const PROJECT_SEARCH_KEYWORDS: Readonly<Record<string, readonly string[]>> = {
  'solar-water-purifier': [
    'water purification',
    'water filtration',
    'clean water',
    'potable water',
    'solar pump',
    'environment',
  ],
  'electromagnetic-crane': [
    'electricity',
    'electromagnet',
    'electromagnetism',
    'solenoid',
    'dc circuit',
  ],
  'natural-ph-indicator-lab': [
    'acid base indicator',
    'litmus alternative',
    'turmeric ph',
    'acids and bases',
  ],
  'plant-cell-3d-cross-section': [
    'cells',
    'plant cells',
    'organelles',
    'cell structure',
  ],
  'trigonometry-height-clinometer': [
    'geometry',
    'trigonometry',
    'angles of elevation',
    'height measurement',
  ],
  'rainwater-watershed-chart': [
    'environment',
    'water conservation',
    'groundwater recharge',
    'watershed',
  ],
  'periscope-reflection-model': [
    'optics',
    'plane mirror',
    'light reflection',
    'law of reflection',
  ],
  'solar-oven-box-cooker': [
    'solar energy',
    'greenhouse effect',
    'thermal radiation',
    'renewable energy',
  ],
  'hydraulic-syringe-lift': [
    'fluid mechanics',
    'hydraulic pressure',
    'pascals law',
    'simple machine',
  ],
  'ohms-law-series-parallel-board': [
    'electricity',
    'electric circuit',
    'series and parallel',
    'dc circuit',
  ],
  'faraday-lenz-induction-coil': [
    'electricity',
    'electromagnetism',
    'magnetic induction',
    'electromagnetic induction',
  ],
  'paper-chromatography-pigments': [
    'ink separation',
    'capillary action',
    'mixture separation',
  ],
  'electrolyte-conductivity-tester': [
    'electricity',
    'electric circuit',
    'ionic conductivity',
    'electrolysis',
  ],
  'potato-osmosis-experiment': [
    'cell membrane',
    'tonicity',
    'semipermeable membrane',
  ],
  'dna-double-helix-3d-model': [
    'genetics',
    'molecular biology',
    'nucleotides',
  ],
  'pythagoras-area-proof-board': [
    'geometry',
    'right triangle',
    'pythagorean theorem',
  ],
  'pascals-triangle-galton-board': [
    'combinatorics',
    'binomial distribution',
    'normal distribution',
  ],
  'conic-sections-3d-cone': [
    'geometry',
    'conics',
    'parabola',
    'ellipse',
    'hyperbola',
  ],
  'solar-day-night-seasons-globe': [
    'geography',
    'earth tilt',
    'solstice',
    'equinox',
  ],
  'aqi-particulate-pollution-chart': [
    'environment',
    'air pollution',
    'particulate matter',
    'aqi',
  ],
};
