export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'sergiusminsk',
		repo: 'light-downloader',
	},
	urls: [
		'https://github.com/sergiusminsk/light-downloader/releases/download/v{version}/LightDownloader-x86.exe',
		'https://github.com/sergiusminsk/light-downloader/releases/download/v{version}/LightDownloader-x64.exe',
		'https://github.com/sergiusminsk/light-downloader/releases/download/v{version}/LightDownloader-ARM64.exe',
	],
});
