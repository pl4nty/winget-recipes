export default defineShard({
	strategy: async () => {
		const { version, rawTag } = await Anthelion.getLatestReleaseFromRedirect({
			owner: 'AdfreeHaven',
			repo: 'cloudserverpc',
		});

		return { version: version.split('.').length < 3 ? `${version}.0` : version, data: { rawTag } };
	},
	urls: ({ data: { rawTag } }) => [
		`https://github.com/AdfreeHaven/cloudserverpc/releases/download/${rawTag}/CloudServerPC.exe`,
	],
});
