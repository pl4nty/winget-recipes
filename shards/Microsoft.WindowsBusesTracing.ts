export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'microsoft',
		repo: 'busiotools',
		tagRegex: /^bt/,
	},
	urls: [
		'https://github.com/microsoft/busiotools/releases/download/bt{version}/busestracing-win-x64.zip',
		'https://github.com/microsoft/busiotools/releases/download/bt{version}/busestracing-win-arm64.zip',
	],
});
