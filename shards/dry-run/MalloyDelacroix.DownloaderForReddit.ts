export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'MalloyDelacroix',
		repo: 'DownloaderForReddit',
	},
	urls: [
		'https://github.com/MalloyDelacroix/DownloaderForReddit/releases/download/v{version}/DownloaderForReddit_v{version}.zip',
	],
});
