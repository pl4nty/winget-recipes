export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'Philip-Droubi',
		repo: 'disk-cleanup-helper',
	},
	urls: [
		'https://github.com/Philip-Droubi/disk-cleanup-helper/releases/download/v{version}/DiskCleanupHelper.exe',
	],
});
