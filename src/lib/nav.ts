import { nav } from "@/config";
import { getTrips } from "@/lib/content";

// The navigation, without Travel until there's a trip: it would lead to an
// empty page. It appears by itself with the first one. Positions is always
// there, even while it's empty.
export async function navItems() {
	const trips = await getTrips();
	return nav.filter((item) => item.href !== "/travel/" || trips.length > 0);
}
