export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'Download-Manager-Community',
		repo: 'Download-Manager',
	},
	urls: [
		'https://github.com/Download-Manager-Community/Download-Manager/releases/download/{github.rawTag}/DownloadManagerInstallerUnpacked.zip',
	],
});
