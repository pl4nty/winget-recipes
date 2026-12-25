export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'losbiw',
		repo: 'erin',
	},
	urls: ['https://github.com/losbiw/erin/releases/download/{github.rawTag}/erin.exe'],
});
