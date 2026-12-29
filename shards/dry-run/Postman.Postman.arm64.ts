export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://www.postman.com/download.html',
		regex: /PP_VERSION="(\d+(?:\.\d+)+)/i,
	},
	urls: ['https://dl.pstmn.io/download/version/{version}/windows_arm64'],
});
