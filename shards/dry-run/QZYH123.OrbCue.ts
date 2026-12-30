export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'QZYH123',
		repo: 'OrbCue',
		method: 'api-latest',
		assetRegex: /^OrbCue_[\d.]+_x64-setup\.exe$/,
	},
});
