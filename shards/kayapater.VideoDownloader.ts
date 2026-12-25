export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'Blackswan-Yazilim',
		repo: 'video-downloader',
	},
	urls: [
		{
			url: 'https://github.com/Blackswan-Yazilim/video-downloader/releases/download/{github.rawTag}/VideoDownloader-{version}-Setup.msi',
			overrides: {
				Architecture: 'x64',
			},
		},
	],
});
