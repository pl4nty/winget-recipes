export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'Omni-Technical-Solutions',
		repo: 'VerbNest-releases',
		method: 'api-latest',
		assetRegex: /^VerbNest-.+-windows-x64-setup\.exe$/i,
	},
});
