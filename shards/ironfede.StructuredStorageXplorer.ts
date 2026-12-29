export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'ironfede',
		repo: 'openmcdf',
		method: 'api-latest',
		assetRegex: /^(?!.*(?:darwin|mac|linux|android)).*\.zip$/i,
	},
});
