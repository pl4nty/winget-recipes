export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'deanxv',
		repo: 'done-hub',
	},
	urls: ['https://github.com/deanxv/done-hub/releases/download/v{version}/done-hub.exe'],
});
