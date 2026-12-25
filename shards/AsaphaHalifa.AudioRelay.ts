export default defineShard({
	strategy: 'sort-versions',
	sortVersions: {
		url: 'https://audiorelay.net/downloads',
		regex: /setups\/windows\/audiorelay-(\d+(?:\.\d+)+)\.exe/i,
	},
	urls: [
		{
			url: 'https://dl.audiorelay.net/setups/windows/audiorelay-{version}.exe',
			overrides: {
				Architecture: 'x64',
			},
		},
	],
});
