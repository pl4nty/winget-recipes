export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'naeem5877',
		repo: 'vibedownloader-desktop',
	},
	urls: [
		'https://github.com/naeem5877/vibedownloader-desktop/releases/download/v{version}/VibeDownloader-Setup-{version}.exe',
	],
});
