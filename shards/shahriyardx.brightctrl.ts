export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'shahriyardx',
		repo: 'brightctrl',
	},
	urls: ['https://github.com/shahriyardx/brightctrl/releases/download/v{version}/brightctrl.exe'],
});
