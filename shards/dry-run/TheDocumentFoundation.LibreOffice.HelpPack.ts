export default defineShard({
	strategy: async () => {
		const root = 'https://downloadarchive.documentfoundation.org/libreoffice/old/';
		const page = await Anthelion.ky(root).text();
		const version = [...page.matchAll(/href="(\d+(?:\.\d+){3})\/"/g)]
			.map((match) => match[1]!)
			.sort((a, b) => b.localeCompare(a, 'en', { numeric: true }))[0]!;
		const links = await Promise.all(
			['x86', 'x86_64', 'aarch64'].map(async (arch) => {
				const folder = `${root}${version}/win/${arch}/`;
				const files = await Anthelion.ky(folder).text();
				return [...files.matchAll(/href="([^"]+_helppack_[^"]+\.msi)"/g)].map(
					(match) => folder + match[1],
				);
			}),
		);

		return { version, data: { links: links.flat() } };
	},
	urls: ({ data: { links } }) => links,
});
