export default defineShard({
	strategy: async () => {
		const page = await Anthelion.ky(
			'https://www.microsoft.com/en-us/download/details.aspx?id=54920',
		).text();
		const links = ['', '_X64'].map(
			(arch) =>
				Anthelion.match(
					page,
					new RegExp(`"url":"(https:[^"]+/accessdatabaseengine${arch}\\.exe)"`, 'i'),
				).groups[0],
		);

		return { version: links[1]!, data: { links } };
	},
	version: { source: 'product' },
	urls: ({ data: { links } }) => links,
});
