export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'ScottSloan',
		repo: 'Bili23-Downloader',
	},
	urls: [
		'https://github.com/ScottSloan/Bili23-Downloader/releases/download/v{version}/Bili23-Downloader_{version}_windows_x64.exe',
	],
});
