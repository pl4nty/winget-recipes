export default defineShard({
	strategy: async () => {
		const { result } = await Anthelion.ky
			.post('https://pc-rel.haimawan.com/cloud/app/version/latest', {
				json: { channelCode: 'haimayun', clientType: 'WINDOWS', platform: 'windows' },
			})
			.json<{ result: { versionName: string; pkgUrl: string } }>();

		return { version: result.versionName, data: { links: [result.pkgUrl] } };
	},
	urls: ({ data: { links } }) => links,
});
