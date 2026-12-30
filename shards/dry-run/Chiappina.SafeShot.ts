export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'mchiappinam',
		repo: 'SafeShot',
	},
	urls: [
		'https://github.com/mchiappinam/SafeShot/releases/download/{github.rawTag}/SafeShot-{version}-Windows-x64.exe',
	],
});
