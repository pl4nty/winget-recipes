export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'rajsriv',
		repo: 'WINbar',
	},
	urls: ['https://github.com/rajsriv/WINbar/releases/download/v{version}/WaybarWin.exe'],
});
