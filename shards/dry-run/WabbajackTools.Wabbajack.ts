export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'wabbajack-tools',
		repo: 'wabbajack',
	},
	urls: ['https://github.com/wabbajack-tools/wabbajack/releases/download/{version}/{version}.zip'],
});
