export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'ClusterM',
		repo: 'hakchi2',
	},
	urls: [
		'https://github.com/ClusterM/hakchi2/releases/download/{github.rawTag}/hakchi2_web_installer.exe',
	],
});
