export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'DBase-In-Rs',
		repo: 'Downloader',
	},
	urls: [
		'https://github.com/DBase-In-Rs/Downloader/releases/download/{github.rawTag}/dbase-downloader-v{version}-windows-x64-setup.exe',
	],
});
