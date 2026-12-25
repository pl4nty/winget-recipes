export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'KoalaBear84',
		repo: 'OpenDirectoryDownloader',
	},
	urls: [
		'https://github.com/KoalaBear84/OpenDirectoryDownloader/releases/download/v{version}/OpenDirectoryDownloader-{version}-win-x64.zip',
	],
});
