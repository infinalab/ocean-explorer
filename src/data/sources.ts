/**
 * Source registry. Creatures reference these ids in `sources`; specific pages
 * go into a creature's `links`. Keep organisation-level entries here.
 */
export interface Source {
  id: string;
  org: string;
  title: string;
  url: string;
}

export const SOURCES: Source[] = [
  { id: 'noaa-oe', org: 'NOAA Ocean Exploration', title: 'NOAA Ocean Exploration', url: 'https://oceanexplorer.noaa.gov/' },
  { id: 'noaa-fisheries', org: 'NOAA Fisheries', title: 'Species Directory', url: 'https://www.fisheries.noaa.gov/species-directory' },
  { id: 'noaa-ocean-service', org: 'NOAA National Ocean Service', title: 'Ocean Facts', url: 'https://oceanservice.noaa.gov/facts/' },
  { id: 'mbari', org: 'Monterey Bay Aquarium Research Institute', title: 'MBARI', url: 'https://www.mbari.org/' },
  { id: 'mba', org: 'Monterey Bay Aquarium', title: 'Animal Guide', url: 'https://www.montereybayaquarium.org/animals/animals-a-to-z' },
  { id: 'si-ocean', org: 'Smithsonian', title: 'Smithsonian Ocean', url: 'https://ocean.si.edu/' },
  { id: 'whoi', org: 'Woods Hole Oceanographic Institution', title: 'WHOI Know Your Ocean', url: 'https://www.whoi.edu/know-your-ocean/' },
  { id: 'worms', org: 'WoRMS', title: 'World Register of Marine Species', url: 'https://www.marinespecies.org/' },
  { id: 'fishbase', org: 'FishBase', title: 'FishBase', url: 'https://www.fishbase.se/' },
  { id: 'sealifebase', org: 'SeaLifeBase', title: 'SeaLifeBase', url: 'https://www.sealifebase.ca/' },
  { id: 'iucn', org: 'IUCN', title: 'IUCN Red List', url: 'https://www.iucnredlist.org/' },
  { id: 'nhm', org: 'Natural History Museum, London', title: 'NHM Discover', url: 'https://www.nhm.ac.uk/discover.html' },
  { id: 'aims', org: 'Australian Institute of Marine Science', title: 'AIMS', url: 'https://www.aims.gov.au/' },
  { id: 'australian-museum', org: 'Australian Museum', title: 'Animal factsheets', url: 'https://australian.museum/learn/animals/' },
  { id: 'nat-geo', org: 'National Geographic', title: 'Animals', url: 'https://www.nationalgeographic.com/animals/' },
  { id: 'schmidt', org: 'Schmidt Ocean Institute', title: 'Schmidt Ocean Institute', url: 'https://schmidtocean.org/' },
  { id: 'uwa-minderoo', org: 'Minderoo-UWA Deep Sea Research Centre', title: 'Deep Sea Research Centre', url: 'https://www.uwa.edu.au/' },
  { id: 'jamstec', org: 'JAMSTEC', title: 'Japan Agency for Marine-Earth Science and Technology', url: 'https://www.jamstec.go.jp/e/' },
  { id: 'te-papa', org: 'Museum of New Zealand Te Papa Tongarewa', title: 'Colossal squid', url: 'https://www.tepapa.govt.nz/' },
  { id: 'britannica', org: 'Encyclopaedia Britannica', title: 'Britannica', url: 'https://www.britannica.com/' },
];

export const SOURCE_BY_ID: Record<string, Source> = Object.fromEntries(SOURCES.map((s) => [s.id, s]));
