export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'google',
		repo: 'UIforETW',
		method: 'api-sort',
		assetRegex: /^etwpackage\d+(?:\.\d+)*\.zip$/i,
	},
});
