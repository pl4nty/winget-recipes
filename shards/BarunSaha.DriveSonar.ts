export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'barun-saha',
		repo: 'drive-sonar',
	},
	urls: [
		'https://github.com/barun-saha/drive-sonar/releases/download/{github.rawTag}/Drive.Sonar_{version}_x64-setup.exe',
	],
});
