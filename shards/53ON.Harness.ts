export default defineShard({
	strategy: 'github-release',
	github: {
		owner: '53on',
		repo: '53on-harness',
	},
	urls: [
		'https://github.com/53on/53on-harness/releases/download/v{version}/53on-setup.exe',
	],
});
