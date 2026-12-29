export default defineShard({
	strategy: async () => {
		const installed = '1.3.27';
		const { version, downloadUrl } = await Anthelion.ky
			.post('https://kev.kuaishou.com/kev/release/checkUpdate', {
				json: {
					platform: 'win32',
					arch: 'x64',
					osRelease: '10.0.22000',
					version: installed,
					appId: '7DzYAECbUK',
				},
			})
			.json<{ version: string; downloadUrl: string }>();

		return { version, data: { links: [downloadUrl] } };
	},
	urls: ({ data: { links } }) => links,
});
