export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'w1lls47',
		repo: 'ghost-drop',
		method: 'api-latest',
		assetRegex: /^GhostDrop-Setup-[\d.]+\.exe$/,
	},
});
