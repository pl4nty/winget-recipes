export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'askowron',
		repo: 'VideoDownloader',
	},
	urls: [
		'https://github.com/askowron/VideoDownloader/releases/download/v{version}/VideoDownloader-{version}-Setup.msi',
	],
});
