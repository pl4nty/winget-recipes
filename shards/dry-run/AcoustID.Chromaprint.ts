export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'acoustid',
		repo: 'chromaprint',
	},
	urls: [
		'https://github.com/acoustid/chromaprint/releases/download/v{version}/chromaprint-fpcalc-{version}-windows-x86_64.zip',
	],
});
