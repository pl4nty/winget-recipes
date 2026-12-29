export default defineShard({
	strategy: async () => {
		const page = await Anthelion.ky('https://www.java.com/en/download/manual.jsp').text();
		const links = ['Windows Offline', 'Windows Offline \\(64-bit\\)'].map(
			(name) =>
				Anthelion.match(
					page,
					new RegExp(`<a href="([^"]*AutoDL\\?BundleId=[^"]*)"[^>]*>\\s*${name}\\s*<`),
				).groups[0],
		);

		return { version: links[1]!, data: { links } };
	},
	version: { source: 'display' },
	urls: ({ data: { links } }) => links,
});
