export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'Mudlet',
		repo: 'Mudlet',
		tagRegex: /^Mudlet-(?=\d+(?:\.\d+)+$)/,
	},
	urls: [
		{
			url: 'https://github.com/Mudlet/Mudlet/releases/download/{github.rawTag}/{github.rawTag}-windows-64-installer.exe',
			overrides: {
				Architecture: 'x64',
			},
		},
	],
});
