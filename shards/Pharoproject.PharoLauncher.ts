export default defineShard({
	strategy: 'redirect-match',
	redirectMatch: {
		url: ['https://files.pharo.org/pharo-launcher/windows'],
		regex: /\/pharo-launcher\/(?<version>\d+(?:\.\d+)+)\/pharo-launcher-\d+(?:\.\d+)+\.msi$/i,
	},
	urls: [
		{
			url: 'https://files.pharo.org/pharo-launcher/{version}/pharo-launcher-{version}.msi',
			overrides: {
				Architecture: 'x64',
			},
		},
	],
});
