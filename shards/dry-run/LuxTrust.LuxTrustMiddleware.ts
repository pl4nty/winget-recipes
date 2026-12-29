export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://www.luxtrust.com/en/middleware',
		regex: /LuxTrust_Middleware_(\d+(?:\.\d+)+)_Win_64bit\.exe/i,
	},
	urls: [
		'https://gitlab.com/LuxTrustPublic/middleware/-/raw/main/LuxTrust_Middleware_{version}_Win_64bit.exe',
	],
});
