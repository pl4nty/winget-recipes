export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'doggy8088',
		repo: 'carnac',
	},
	urls: [
		{
			url: 'https://github.com/doggy8088/carnac/releases/download/{github.rawTag}/Carnac-{version}-Setup.exe',
			overrides: {
				Architecture: 'x64',
			},
		},
	],
});
