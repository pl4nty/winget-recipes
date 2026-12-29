export default defineShard({
	strategy: async () => {
		const { version, download } = await Anthelion.ky
			.post('https://update-windows.grammarly.com/update', {
				json: { currentVersion: '1.0.16.275' },
			})
			.json<{ version: string; download: string }>();

		return { version, data: { links: [download] } };
	},
	urls: ({ data: { links } }) => links,
});
