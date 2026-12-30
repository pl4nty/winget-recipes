export default defineShard({
	strategy: 'page-match',
	version: {
		source: 'product',
	},
	pageMatch: {
		url: 'https://raw.githubusercontent.com/microsoft/WSL/master/distributions/DistributionInfo.json',
		regex: /(?<link>https?:[^"'\s<>]*?OracleLinux_9\.5-\d+\.Appx)/i,
	},
	urls: ['{captures.link}'],
});
