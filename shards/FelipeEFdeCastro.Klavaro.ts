export default defineShard({
	strategy: 'sort-versions',
	sortVersions: {
		url: 'https://sourceforge.net/projects/klavaro/rss?path=/',
		regex: /\/projects\/klavaro\/files\/klavaro-(\d+(?:\.\d+)+)-win-setup\.exe\/download/i,
	},
	urls: [
		{
			url: 'https://sourceforge.net/projects/klavaro/files/klavaro-{version}-win-setup.exe/download',
			overrides: {
				Architecture: 'x64',
			},
		},
	],
});
