export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'FlaUI',
		repo: 'FlaUInspect',
		method: 'api-sort',
		assetRegex: /^(?:FlaUInspect\.\d+\.\d+\.\d+\.zip)$/i,
	},
});
