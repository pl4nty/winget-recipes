export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'RareDevs',
		repo: 'Rare',
	},
	urls: ['https://github.com/RareDevs/Rare/releases/download/{version}/Rare-{version}.0.msi'],
});
