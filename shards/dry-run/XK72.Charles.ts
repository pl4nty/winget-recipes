export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://www.charlesproxy.com/download/latest-release/',
		regex: /The latest version of Charles is (?<version>\d+(?:\.\d+)+)\./i,
	},
	version: '{version}.1',
	urls: [
		'https://www.charlesproxy.com/assets/release/{version}/charles-proxy-{version}-win-x86_64.appx',
	],
});
