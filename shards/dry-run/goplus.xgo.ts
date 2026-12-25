export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'goplus',
		repo: 'xgo',
	},
	urls: [
		'https://github.com/goplus/xgo/releases/download/v{version}/xgo{version}.windows-386.zip',
		'https://github.com/goplus/xgo/releases/download/v{version}/xgo{version}.windows-amd64.zip',
		'https://github.com/goplus/xgo/releases/download/v{version}/xgo{version}.windows-arm64.zip',
	],
});
