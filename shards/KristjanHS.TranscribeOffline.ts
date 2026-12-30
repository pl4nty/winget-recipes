export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'KristjanHS',
		repo: 'transcribe-offline',
		method: 'api-latest',
		assetRegex: /^transcribe-offline-v[\d.]+\.zip$/,
	},
});
