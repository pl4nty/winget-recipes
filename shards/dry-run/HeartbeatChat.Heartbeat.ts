export default defineShard({
	strategy: async () => {
		const { version, artifacts } = await Anthelion.ky(
			'https://download.todesktop.com/210205xfemjc3he/td-latest.json',
		).json<{ version: string; artifacts: { nsis: { x64: { url: string } } } }>();

		return { version, data: { links: [artifacts.nsis.x64.url] } };
	},
	urls: ({ data: { links } }) => links,
});
