export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://nilesoft.org/download',
		regex: /\/download\/shell\/(?<version>\d+(?:\.\d+)+)\/setup-x64\.msi/i,
	},
	urls: [
		'https://nilesoft.org/download/shell/{version}/setup-x64.msi',
		'https://nilesoft.org/download/shell/{version}/setup-x86.msi',
		'https://nilesoft.org/download/shell/{version}/setup-arm64.msi',
	],
});
