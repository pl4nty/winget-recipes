export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'NyxiYT',
		repo: 'yt-download-manager',
	},
	urls: [
		'https://github.com/NyxiYT/yt-download-manager/releases/download/v{version}/YTDownloadManager-Setup-x64.exe',
		'https://github.com/NyxiYT/yt-download-manager/releases/download/v{version}/YTDownloadManager-Setup-x86.exe',
	],
});
