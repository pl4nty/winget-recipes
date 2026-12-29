export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'pavel-purma',
		repo: 'dockering',
	},
	urls: [
		'https://github.com/pavel-purma/dockering/releases/download/v{version}/Dockering-Setup-x64.exe',
		'https://github.com/pavel-purma/dockering/releases/download/v{version}/Dockering-Setup-arm64.exe',
	],
});
