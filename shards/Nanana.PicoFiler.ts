export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'nanana03',
		repo: 'picofiler-release',
	},
	urls: [
		'https://github.com/nanana03/picofiler-release/releases/download/v{version}/PicoFiler-{version}-setup.exe',
	],
});
