export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'compusophy',
		repo: 'localharness',
	},
	urls: [
		'https://github.com/compusophy/localharness/releases/download/v{version}/localharness-windows-x86_64.zip',
	],
});
