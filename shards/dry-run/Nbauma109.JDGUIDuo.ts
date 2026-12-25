export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'nbauma109',
		repo: 'jd-gui-duo',
	},
	urls: [
		'https://github.com/nbauma109/jd-gui-duo/releases/download/{version}/jd-gui-duo-windows-{version}-setup.exe',
	],
});
