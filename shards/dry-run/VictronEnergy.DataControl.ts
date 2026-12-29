export default defineShard({
	strategy: async () => {
		const { sections } = await Anthelion.ky(
			'https://www-api.victronenergy.com/www2-api/v1/software/14/',
		).json<{ sections: { accordion: { links: { label: string; url: string }[] }[] }[] }>();
		const link = sections
			.flatMap(({ accordion }) => accordion.flatMap(({ links }) => links))
			.find(({ label, url }) => label.includes('VE Data Control Setup') && url.endsWith('.zip'));
		if (!link) throw new Error('No VE Data Control Setup download');
		const {
			groups: [version],
		} = Anthelion.match(link.label, /\(([\d.]+)\)/);

		return { version, data: { links: [new URL(link.url, 'https://www.victronenergy.com').href] } };
	},
	urls: ({ data: { links } }) => links,
});
