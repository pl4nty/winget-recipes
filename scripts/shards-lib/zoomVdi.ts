// Zoom's "VDI releases and downloads" article lists every build, in no fixed order.
export async function latestZoomVdi() {
	const page = await Anthelion.ky(
		'https://support.zoom.com/hc/en/article?id=zm_kb&sysparm_article=KB0063810',
	).text();
	const builds = [...page.matchAll(/download\/vdi\/(\d+(?:\.\d+){3})\//g)].map(
		([, build]) => build!,
	);
	const build = builds.sort((a, b) => b.localeCompare(a, undefined, { numeric: true }))[0]!;
	const [major, minor, , revision] = build.split('.');

	return { version: `${major}.${minor}.${revision}`, data: { build } };
}
