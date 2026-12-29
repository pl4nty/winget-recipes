export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'rauell1',
		repo: 'drive-sweep',
	},
	urls: [
		'https://github.com/rauell1/drive-sweep/releases/download/v{version}/DriveSweep-Setup-{version}.exe',
	],
});
