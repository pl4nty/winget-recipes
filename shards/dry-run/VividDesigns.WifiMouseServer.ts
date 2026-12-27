export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'michaelnpsp',
		repo: 'WifiMouseServer',
	},
	version: '{version}.0.0',
	urls: [
		{
			url: 'https://github.com/michaelnpsp/WifiMouseServer/releases/download/{github.rawTag}/WifiMouseServerInstall.exe',
			overrides: {
				Architecture: 'x64',
			},
		},
	],
});
