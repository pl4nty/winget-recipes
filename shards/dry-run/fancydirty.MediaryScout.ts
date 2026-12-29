export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'fancydirty',
		repo: 'mediary-scout',
		method: 'api-latest',
		assetRegex: /^Mediary\.Scout\.Setup\.\d+(?:[._]\d+)*\.exe$/i,
	},
});
