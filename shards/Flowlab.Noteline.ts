export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'flowlab-works',
		repo: 'noteline-releases',
	},
	urls: [
		'https://github.com/flowlab-works/noteline-releases/releases/download/v{version}/Noteline-Setup.exe',
	],
});
