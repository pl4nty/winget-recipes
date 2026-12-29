export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'ekicyou',
		repo: 'areka',
	},
	urls: [
		'https://github.com/ekicyou/areka/releases/download/v{version}/areka-{version}-x64.zip',
		'https://github.com/ekicyou/areka/releases/download/v{version}/areka-{version}-arm64.zip',
	],
});
