import { officeSpaces } from "@/features/offices/data/officeSpaces.mock";
import { City } from "../types/city.types";

const cityNames = [
    "Jakarta Pusat",
    "Jakarta Selatan",
    "Bandung",
    "Bekasi",
    "Surabaya",
    "Yogyakarta",
    "Semarang",
    "Bekasi",
    "Manado",
    "Medan",
    "Depok",
    "Bogor",
];

export const cities: City[] = cityNames.map((name, i) => {
    const officeCount = officeSpaces.filter((space) => space.location === name).length;

    return {
        id: i + 1,
        name,
        officeCount: officeCount,
        image: `/assets/images/thumbnails/thumbnails-${(i % 3) + 1}.png`,
        slug: name.toLowerCase().replace(/ /g, "-"),
    };
});