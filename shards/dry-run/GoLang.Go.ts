export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://go.dev/dl/?mode=json',
		regex: /go(\d+(?:\.\d+)+)\.windows-386\.msi/i,
	},
	urls: [
		'https://go.dev/dl/go{version}.windows-386.msi',
		'https://go.dev/dl/go{version}.windows-amd64.msi',
		'https://go.dev/dl/go{version}.windows-arm64.msi',
	],
});
