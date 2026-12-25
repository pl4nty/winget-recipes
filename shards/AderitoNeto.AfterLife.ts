export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'ad3rito',
		repo: 'AfterLife',
	},
	urls: [
		'https://github.com/ad3rito/AfterLife/releases/download/{github.rawTag}/AfterLife.Installer.exe',
	],
});
