export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'Tryanks',
		repo: 'tcode',
	},
	urls: [
		'https://github.com/Tryanks/tcode/releases/download/v{version}/tcode-headless-{version}-windows-x64.zip',
		'https://github.com/Tryanks/tcode/releases/download/v{version}/tcode-headless-{version}-windows-arm64.zip',
	],
});
