export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'junapur',
		repo: 'sens',
		method: 'api-latest',
		assetRegex: /^sens_[\d.]+_windows_amd64\.zip$/,
	},
});
