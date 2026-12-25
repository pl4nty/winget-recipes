export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'CalcProgrammer1',
		repo: 'OpenRGB',
		method: 'api-latest',
		assetRegex: /^OpenRGB_[\d.]+_Windows_64_[0-9a-f]+\.msi$/i,
	},
	versionRemove: 'release_',
	version: '{version}.0',
});
