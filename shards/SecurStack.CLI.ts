export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://downloads.securstack.io/cli/latest.txt',
		regex: /^(?<version>\d+(?:\.\d+)+)\s*$/i,
	},
	urls: ['https://downloads.securstack.io/cli/v{version}/securstack-windows-x64.exe'],
});
