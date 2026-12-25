export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'GioPalusa',
		repo: 'SRT-downloader',
	},
	urls: [
		'https://github.com/GioPalusa/SRT-downloader/releases/download/v{version}/srt-download-windows-x64.exe',
	],
});
