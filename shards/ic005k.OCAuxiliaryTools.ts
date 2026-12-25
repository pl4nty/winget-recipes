export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'ic005k',
		repo: 'OCAuxiliaryTools',
	},
	urls: [
		{
			url: 'https://github.com/ic005k/OCAuxiliaryTools/releases/download/{github.rawTag}/OCAT-Win64.zip',
			overrides: {
				Architecture: 'x64',
			},
		},
	],
});
