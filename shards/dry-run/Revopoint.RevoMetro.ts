export default defineShard({
	strategy: async () => {
		const { data } = await Anthelion.ky
			.post('https://api.infly3d.com/software/version/info', {
				json: {
					deploy: 'test',
					sn_code: 'FFFFFFFFFFFFFM151',
					user_version_string: 'v5.8.0.134',
					version_desc_language: 'en_US',
				},
			})
			.json<{ data: { target_version: string } }>();
		const version = data.target_version.replace(/^v/, '');

		return { version };
	},
	urls: ['https://dl.revopoint3d.com/softs/revometro/RevoMetro-{version}-windows-x86_64.exe'],
});
