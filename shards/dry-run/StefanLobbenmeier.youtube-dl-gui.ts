export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'StefanLobbenmeier',
		repo: 'youtube-dl-gui',
	},
	urls: [
		'https://github.com/StefanLobbenmeier/youtube-dl-gui/releases/download/v{version}/Open-Video-Downloader-Setup-{version}.exe',
	],
});
