export default defineShard({
	strategy: async () => {
		const read = async (major: number) => {
			const response = await fetch(`https://ggnome.com/appcast/object2vr/${major}/stable`);
			return response.ok ? response.text() : '';
		};
		let major = 4;
		let feed = await read(major);
		for (
			let next = await read(major + 1);
			next.includes('windows64');
			next = await read(major + 1)
		) {
			feed = next;
			major++;
		}
		const versions = [
			...feed.matchAll(
				/<enclosure url="([^"]+)"[^>]*shortVersionString="([\d.]+)"[^>]*os="windows64"/g,
			),
		];
		const [, link, version] = versions.sort((a, b) =>
			b[2]!.localeCompare(a[2]!, 'en', { numeric: true }),
		)[0]!;

		return { version: version!, data: { links: [link!] } };
	},
	urls: ({ data: { links } }) => links,
});
