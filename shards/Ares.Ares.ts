export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://amzn-s3-ares-ins.s3.sa-east-1.amazonaws.com/ares-0.3.1-x86_64.msi',
		regex: /oductVersion(\d+(?:\.\d+)+)/i,
	},
	urls: ['https://amzn-s3-ares-ins.s3.sa-east-1.amazonaws.com/ares-{version}-x86_64.msi'],
});
