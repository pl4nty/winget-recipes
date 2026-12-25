export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'eufymake',
		repo: 'eufyMake-PrusaSlicer-Release',
		method: 'api-latest',
		assetRegex: /^eufyMake_Studio_.*\.exe$/i,
	},
});
