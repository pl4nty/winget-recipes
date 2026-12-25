export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'manfred-mueller',
		repo: 'NTPSync',
	},
	urls: [
		{
			url: 'https://github.com/manfred-mueller/NTPSync/releases/download/{version}/NTPSync-Setup-{version}.exe',
			overrides: {
				Architecture: 'x64',
			},
		},
		{
			url: 'https://github.com/manfred-mueller/NTPSync/releases/download/{version}/NTPSync.exe',
			overrides: {
				Architecture: 'x64',
			},
		},
	],
});
