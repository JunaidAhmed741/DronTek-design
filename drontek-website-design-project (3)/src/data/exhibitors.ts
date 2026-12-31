// Sample exhibitor directory modelled on the BSDA 2026 "Exhibitor Listing".
// Replace with the full supplied list (CSV/JSON) – the directory UI handles hundreds of rows.
export type Exhibitor = { name: string; country: string; code: string; stand: string; sector: string };

const rows: [string, string, string, string, string][] = [
  ["Bisalloy", "Australia", "au", "C471", "Armour"],
  ["DroneShield", "Australia", "au", "C1465", "Counter-UAS"],
  ["Inner Range", "Australia", "au", "B1529", "Security"],
  ["Advantage Austria", "Austria", "at", "C339", "Trade body"],
  ["Belassi GmbH", "Austria", "at", "E510", "Components"],
  ["Diamond Aircraft Industries GmbH", "Austria", "at", "C339", "Aerospace"],
  ["Frequentis AG", "Austria", "at", "C339", "Communications"],
  ["Belgian Advanced Technology Systems (BATS)", "Belgium", "be", "A335", "Land systems"],
  ["European Commission – DG DEFIS", "Belgium", "be", "B121", "Institution"],
  ["FN Herstal", "Belgium", "be", "A635", "Small arms"],
  ["ILIAS Solutions", "Belgium", "be", "C151", "Software"],
  ["Embraer", "Brazil", "br", "E309", "Aerospace"],
  ["International Armored Group BG", "Bulgaria", "bg", "A425", "Armoured vehicles"],
  ["Machinehead EOOD", "Bulgaria", "bg", "D736", "Manufacturing"],
  ["Metal Technology Group (MTGBG)", "Bulgaria", "bg", "A1309", "Manufacturing"],
  ["Evertz Microsystems", "Canada", "ca", "B131", "Communications"],
  ["Macrodyne Technologies", "Canada", "ca", "G615", "Components"],
  ["Scentroid", "Canada", "ca", "C1459", "CBRN"],
  ["DOK-ING", "Croatia", "hr", "E115", "Unmanned ground"],
  ["Protostar Labs", "Croatia", "hr", "D719", "UAS"],
  ["AERO Vodochody Aerospace", "Czech Republic", "cz", "A1021", "Aerospace"],
  ["CzechTrade", "Czech Republic", "cz", "C1539", "Trade body"],
  ["Česká zbrojovka", "Czech Republic", "cz", "C1539", "Small arms"],
  ["Airbus Helicopters", "France", "fr", "A407", "Rotary-wing"],
  ["Delair", "France", "fr", "B436", "UAS"],
  ["Exail Robotics", "France", "fr", "C1239", "Robotics"],
  ["KNDS CBRN", "France", "fr", "B1515", "CBRN"],
  ["Lacroix", "France", "fr", "D129", "Countermeasures"],
  ["MBDA", "France", "fr", "B507", "Missiles"],
  ["SBG Systems", "France", "fr", "C371", "Navigation"],
  ["Thales", "France", "fr", "B1219", "Electronics"],
  ["ACS Armoured Car Systems", "Germany", "de", "DC01", "Armoured vehicles"],
  ["Airbus Defence and Space", "Germany", "de", "A321", "Aerospace"],
  ["ARX Robotics", "Germany", "de", "E509", "Unmanned ground"],
  ["Diehl Defence", "Germany", "de", "A807", "Air defence"],
  ["Fabbrica d'Armi P. Beretta", "Italy", "it", "A421", "Small arms"],
  ["Leonardo", "Italy", "it", "C1159", "Electronics"],
  ["TEKNE", "Italy", "it", "B515", "Electronics"],
  ["SKY Perfect JSAT", "Japan", "jp", "E820", "Satellite"],
  ["ExPro Solutions", "Kazakhstan", "kz", "A2000", "Services"],
  ["Aerostrat Systems", "Romania", "ro", "A110", "UAS"],
  ["Carpathian UAV", "Romania", "ro", "A114", "UAS"],
  ["Black Sea Robotics", "Romania", "ro", "A118", "Robotics"],
  ["Lynx Counter-UAS", "Romania", "ro", "A122", "Counter-UAS"],
  ["Danube Dynamics", "Romania", "ro", "A130", "Propulsion"],
  ["Orion Tactical", "Poland", "pl", "D312", "Tactical systems"],
  ["Falcon Optronics", "Türkiye", "tr", "E212", "Optronics"],
  ["Sentinel C2", "United Kingdom", "gb", "D415", "Command & control"],
  ["Helios Aerospace", "United States", "us", "F101", "Aerospace"],
  ["Vector Payloads", "United States", "us", "F118", "Payloads"],
];

export const EXHIBITORS: Exhibitor[] = rows.map(([name, country, code, stand, sector]) => ({ name, country, code, stand, sector }));

export const flag = (code: string) =>
  code
    .toUpperCase()
    .replace(/./g, (c) => String.fromCodePoint(127397 + c.charCodeAt(0)));
