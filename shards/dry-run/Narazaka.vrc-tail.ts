export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'Narazaka',
		repo: 'vrc-tail',
	},
	urls: ['https://github.com/Narazaka/vrc-tail/releases/download/v{version}/vrc-tail.exe'],
});
