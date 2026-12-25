export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'ruslanlap',
		repo: 'PowerToysRun-VideoDownloader',
	},
	urls: [
		'https://github.com/ruslanlap/PowerToysRun-VideoDownloader/releases/download/{github.rawTag}/VideoDownloader-Setup-{version}-x64.exe',
		'https://github.com/ruslanlap/PowerToysRun-VideoDownloader/releases/download/{github.rawTag}/VideoDownloader-Setup-{version}-arm64.exe',
	],
});
