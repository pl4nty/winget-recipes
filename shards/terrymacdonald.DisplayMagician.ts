export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'terrymacdonald',
		repo: 'DisplayMagician',
		method: 'api-list',
		assetRegex: /^DisplayMagicianSetup_v.*\.exe$/i,
	},
});
