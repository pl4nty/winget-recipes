export default defineShard({
	strategy: async () => {
		const { updater } = await Anthelion.ky(
			'https://desktop-config.juno.ea.com/globalConfig.json',
		).json<{ updater: { url: string } }>();
		const {
			recommended: { version },
		} = await Anthelion.ky(`${updater.url}/autopatch/upgrade/buckets/92`).json<{
			recommended: { version: string };
		}>();
		const { installerURL } = await Anthelion.ky(
			`${updater.url}/autopatch/versions/${version}?locale=en-US`,
		).json<{ installerURL: string }>();

		return { version, data: { links: [installerURL] } };
	},
	urls: ({ data: { links } }) => links,
});
