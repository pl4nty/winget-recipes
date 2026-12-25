export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'anywhere-labs',
		repo: 'dsh-desktop',
	},
	urls: [
		'https://github.com/anywhere-labs/dsh-desktop/releases/download/v{version}/DSH-NEXT-{version}-x64-Setup.exe',
	],
});
