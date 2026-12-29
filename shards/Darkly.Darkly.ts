export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'darkly-art',
		repo: 'darkly',
	},
	urls: [
		'https://github.com/darkly-art/darkly/releases/download/v{version}/Darkly-{version}-windows-x64.exe',
		'https://github.com/darkly-art/darkly/releases/download/v{version}/Darkly-{version}-windows-arm64.exe',
	],
});
