export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://www.itu.int/en/ITU-R/software/Pages/space-network-software.aspx',
		regex: /(?<link>[^"'\s<>]*?Installer-v[\d._-]+-(?<version>\d+(?:\.\d+)+)\.exe)/i,
	},
	urls: ['https://www.itu.int{captures.link}'],
});
