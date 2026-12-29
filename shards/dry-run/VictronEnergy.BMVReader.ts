export default defineShard({
	strategy: async () => {
		const { sections } = await Anthelion.ky(
			'https://www-api.victronenergy.com/www2-api/v1/software/2/',
		).json<{ sections: { accordion: { links: { label: string; url: string }[] }[] }[] }>();
		const link = sections
			.flatMap(({ accordion }) => accordion.flatMap(({ links }) => links))
			.find(({ label, url }) => label.includes('BMV Reader') && url.endsWith('.zip'));
		if (!link) throw new Error('No BMV Reader download');
		const {
			groups: [version],
		} = Anthelion.match(link.label, /\(([\d.]+)\)/);

		return { version, data: { links: [new URL(link.url, 'https://www.victronenergy.com').href] } };
	},
	urls: ({ data: { links } }) => links,
});
