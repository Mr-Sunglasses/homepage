import { nav } from "@/config";
import { getPositions, getTrips } from "@/lib/content";

// The navigation, without sections that have nothing in them yet: they'd
// lead to an empty page. Each appears by itself with its first entry.
export async function navItems() {
	const [positions, trips] = await Promise.all([getPositions(), getTrips()]);
	const empty = new Set([
		positions.length === 0 && "/positions/",
		trips.length === 0 && "/travel/",
	]);
	return nav.filter((item) => !empty.has(item.href));
}
