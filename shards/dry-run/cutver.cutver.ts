export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'cutver',
		repo: 'cutver',
	},
	urls: [
		'https://github.com/cutver/cutver/releases/download/v{version}/cutver-plugins-{version}-windows-x86_64.zip',
		'https://github.com/cutver/cutver/releases/download/v{version}/cutver-plugins-{version}-windows-arm64.zip',
	],
});
