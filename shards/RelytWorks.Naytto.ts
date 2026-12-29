export default defineShard({
	strategy: async () => {
		const { payload } = await Anthelion.ky(
			'https://download.naytto.com/windows/production/latest.json',
		).json<{ payload: string }>();
		const { version } = JSON.parse(Buffer.from(payload, 'base64').toString()) as {
			version: string;
		};

		return {
			version,
			data: {
				links: [`https://download.naytto.com/windows/production/NayttoSetup-${version}.exe`],
			},
		};
	},
	urls: ({ data: { links } }) => links,
});
