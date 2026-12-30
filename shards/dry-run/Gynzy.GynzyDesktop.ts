export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'gynzy',
		repo: 'gynzy-desktop-releases',
		method: 'api-latest',
		assetRegex: /^GynzyDesktop\.exe$/,
	},
});
