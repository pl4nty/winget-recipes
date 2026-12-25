export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://clonespy.com/download/',
		regex: /clonespy\.com\/english\/download\/cspy(?<major>\d)(?<minor>\d{2})\.exe/i,
	},
	version: '{captures.major}.{captures.minor}',
	urls: ['https://clonespy.com/english/download/cspy{captures.major}{captures.minor}.exe'],
});
