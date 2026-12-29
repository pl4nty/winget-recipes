export default defineShard({
	strategy: 'page-match',
	version: '{version}.0',
	pageMatch: {
		url: 'https://www.postman.com/downloads/postman-agent/',
		regex: /\.\d+rem\]\s*py-\[(\d+(?:\.\d+)+)/i,
	},
	urls: ['https://dl-agent.pstmn.io/download/version/{version}.0/windows_64'],
});
