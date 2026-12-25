export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'mpc-qt',
		repo: 'mpc-qt',
	},
	urls: [
		'https://github.com/mpc-qt/mpc-qt/releases/download/v{version}/mpc-qt-win-x64-{version}.zip',
	],
});
