export default defineShard({
	strategy: async () => {
		const { version, artifacts } = await Anthelion.ky(
			'https://download.todesktop.com/2309274alx08xhf/td-latest.json',
		).json<{ version: string; artifacts: { nsis: { x64: { path: string } } } }>();
		const {
			groups: [build],
		} = Anthelion.match(artifacts.nsis.x64.path, /Build ([a-z\d]+)/i);

		return {
			version,
			data: { links: [`https://download.quillmeetings.com/builds/${build}/windows/nsis/x64`] },
		};
	},
	urls: ({ data: { links } }) => links,
});
