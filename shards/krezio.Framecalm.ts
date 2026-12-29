export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'krezio',
		repo: 'framecalm',
	},
	urls: [
		'https://github.com/krezio/framecalm/releases/download/v{version}/Framecalm-Setup.exe',
	],
});
