/** Matches a regex in the scripts that a page loads. For sites that name the version only in their JavaScript bundle. */
export const matchPageScripts = async (page: string, pattern: RegExp) => {
	const html = await Anthelion.ky(page).text();
	const scripts = new Set(
		[...html.matchAll(/[^"'\s=(]+\.js(?=["'?])/g)].map(([src]) => new URL(src, page).href),
	);
	for (const script of scripts) {
		const match = pattern.exec(await Anthelion.ky(script).text());
		if (match) return match;
	}
	throw new Error(`No script of ${page} matches ${pattern}`);
};
