export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'LinuxSuRen',
		repo: 'http-downloader',
		method: 'api-sort',
		perPage: 100,
		tagRegex: /^v?(?=\d)/,
		assetRegex: /^hd-windows-amd64\.msi$/i,
	},
});
