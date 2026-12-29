export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://www.hp.com/us-en/solutions/client-management-solutions/download.html',
		regex: /hp-cmsl-(\d+(?:\.\d+)+)\.exe/i,
	},
	urls: ['https://hpia.hpcloud.hp.com/downloads/cmsl/hp-cmsl-{version}.exe'],
});
