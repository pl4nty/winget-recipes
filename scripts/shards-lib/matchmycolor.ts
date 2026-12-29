export const page =
	'https://www.datacolor.com/business-solutions/customer-support/colibri-software-downloads/';
export const stableUrl = (file: string, version: string) =>
	`https://cdn.matchmycolor.com/colibri/${version}/${file}_${version}.exe`;

export const exists = async (target: string) => {
	try {
		const response = await fetch(target, { method: 'HEAD' });
		return response.ok;
	} catch {
		return false;
	}
};

// The download page can lag behind the CDN (26.2.0 while 26.3.0 was out), so this also probes the CDN.
export async function latestStable(file: string) {
	const html = await fetch(page).then((response) => response.text());
	const listed = [...html.matchAll(/cdn\.matchmycolor\.com\/colibri\/(\d+\.\d+\.\d+)\/Colibri_/g)]
		.map((m) => m[1])
		.sort(Anthelion.compareVersions)
		.at(-1);
	if (!listed) throw new Error('No stable Colibri build found');
	const [listedMajor, listedMinor] = listed.split('.').map(Number);
	const releases = [
		...Array.from({ length: 6 }, (_, i) => `${listedMajor}.${listedMinor + i}`),
		...Array.from({ length: 4 }, (_, i) => `${listedMajor + 1}.${i}`),
	].flatMap((release) => Array.from({ length: 5 }, (_, patch) => `${release}.${patch}`));
	const published = await Promise.all(
		releases.map(async (version) => ((await exists(stableUrl(file, version))) ? [version] : [])),
	);
	return [listed, ...published.flat()].sort(Anthelion.compareVersions).at(-1)!;
}
