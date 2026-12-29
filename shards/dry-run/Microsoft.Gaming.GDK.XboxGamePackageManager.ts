export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'microsoft',
		repo: 'PackageUploader',
		method: 'api-latest',
		assetRegex: /^PackageUploader\.\d+(?:[._]\d+)*\.win-x64\.zip$/i,
	},
});
