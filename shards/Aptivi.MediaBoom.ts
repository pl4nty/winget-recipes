export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'Aptivi',
		repo: 'MediaBoom',
	},
	urls: [
		'https://github.com/Aptivi/MediaBoom/releases/download/{github.rawTag}/mediaboom-win-x64-installer.exe',
		'https://github.com/Aptivi/MediaBoom/releases/download/{github.rawTag}/mediaboom-win-arm64-installer.exe',
	],
});
