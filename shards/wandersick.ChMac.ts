export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'wandersick',
		repo: 'chmac',
		method: 'api-latest',
		assetRegex: /^ChMac-[\d.]+_Silent_Installer\.exe$/i,
	},
});
