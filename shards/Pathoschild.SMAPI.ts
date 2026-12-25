export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'Pathoschild',
		repo: 'SMAPI',
	},
	urls: [
		{
			url: 'https://github.com/Pathoschild/SMAPI/releases/download/{version}/SMAPI-{version}-installer.zip',
			overrides: {
				Architecture: 'neutral',
			},
		},
	],
});
