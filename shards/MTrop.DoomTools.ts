export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'MTrop',
		repo: 'DoomTools',
		method: 'api-list',
		tagRegex: /-RELEASE$/,
		assetRegex: /^doomtools-setup-jre-[\d.]+\.exe$/i,
	},
	version: '{version|.|-}',
});
