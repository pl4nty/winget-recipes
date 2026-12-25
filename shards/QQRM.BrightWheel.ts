export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'qqrm',
		repo: 'brightwheel',
	},
	urls: ['https://github.com/qqrm/brightwheel/releases/download/v{version}/brightwheel.exe'],
});
