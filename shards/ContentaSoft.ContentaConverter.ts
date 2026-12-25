export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://www.contenta-converter.com/download.php?language=en',
		regex:
			/ContentaConverterPremium(?<edition>\d{4})-Setup\.exe["'][\s\S]*?class="dl-version">v(?<version>\d+(?:\.\d+)+)</i,
	},
	urls: [
		'https://www.contenta-software.com/ContentaConverterPremium{captures.edition}-Setup-{version}.exe',
	],
});
