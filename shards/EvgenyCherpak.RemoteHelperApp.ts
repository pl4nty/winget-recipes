export default defineShard({
	strategy: 'redirect-match',
	redirectMatch: {
		url: ['https://cherpake.com/latest.php?os=win'],
		regex: /\/RemoteSetup-(?<version>\d+\.\d+)\.exe$/i,
	},
	version: '{version}.0.0',
	urls: [
		{
			url: 'https://downloads.cherpake.com/RemoteSetup-{version}.exe',
			overrides: {
				Architecture: 'x64',
			},
		},
	],
});
