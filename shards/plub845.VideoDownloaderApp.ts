export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'plub845',
		repo: 'VideoDownloaderApp',
	},
	urls: [
		{
			url: 'https://github.com/plub845/VideoDownloaderApp/releases/download/v{version}/VideoDownloaderApp_Setup_v{version}.exe',
			overrides: {
				Architecture: 'x64',
			},
		},
	],
});
