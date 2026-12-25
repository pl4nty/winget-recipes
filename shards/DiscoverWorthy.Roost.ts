export default defineShard({
	strategy: 'tauri',
	tauri: {
		url: 'https://downloads.discoverworthy.com/roost/latest.json',
	},
	urls: [
		{
			url: 'https://downloads.discoverworthy.com/roost/DiscoverWorthy-Roost-Setup-{version}.exe',
			overrides: {
				Architecture: 'x64',
			},
		},
	],
});
