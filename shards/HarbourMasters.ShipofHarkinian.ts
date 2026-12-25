export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'HarbourMasters',
		repo: 'Shipwright',
		method: 'api-sort',
		assetRegex: /^(?:SoH\-Ackbar\-Delta\-Win64\.zip)$/i,
	},
});
