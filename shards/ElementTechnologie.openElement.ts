export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://openelement.uk/Download.htm',
		regex: />(?<version>\d+\.\d+) R(?<release>\d+) \| \d+ Mb/i,
	},
	version: '{version}.{captures.release}',
	urls: ['https://openelement.uk/Files/Other/openElement.exe'],
});
