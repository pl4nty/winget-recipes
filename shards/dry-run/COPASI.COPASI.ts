export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'copasi',
		repo: 'COPASI',
		method: 'api-sort',
		tagRegex: /^Build-/,
		assetRegex: /^COPASI-\d+(?:\.\d+)*-Windows\.exe$/i,
	},
	version: 'Build-{version}',
});
