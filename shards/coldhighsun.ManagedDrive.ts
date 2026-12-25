export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'coldhighsun',
		repo: 'ManagedDrive',
	},
	urls: [
		'https://github.com/coldhighsun/ManagedDrive/releases/download/{github.rawTag}/ManagedDrive-Setup-v{version}.exe',
	],
});
