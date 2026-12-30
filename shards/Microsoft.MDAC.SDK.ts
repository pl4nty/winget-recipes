export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://www.microsoft.com/en-us/download/details.aspx?id=21995',
		regex: /"url":"(?<link>https:[^"]+\/mdac(?<major>\d)(?<minor>\d)sdk\.msi)"/,
	},
	version: '{captures.major}.{captures.minor}',
	urls: ['{captures.link}'],
});
