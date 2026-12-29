export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'huvubb',
		repo: 'DiskCleaner',
	},
	urls: [
		'https://github.com/huvubb/DiskCleaner/releases/download/v{version}/DiskCleaner.exe',
	],
});
