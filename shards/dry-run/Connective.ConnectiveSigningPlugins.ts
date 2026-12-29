export default defineShard({
	strategy: async () => {
		const prefix = 'https://plugin.connective.eu/';
		const index = await Anthelion.ky(`${prefix}download-index.json`, {
			headers: { accept: '*/*' },
		}).json<Record<string, string>>();
		const link = new URL(index['windows-plugin-local:latest']!, prefix).href;
		const {
			groups: [version],
		} = Anthelion.match(link, /(\d+(?:\.\d+)+)\.msi/);

		return { version, data: { links: [link] } };
	},
	urls: ({ data: { links } }) => links,
});
