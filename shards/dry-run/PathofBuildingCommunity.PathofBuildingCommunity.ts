export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'PathOfBuildingCommunity',
		repo: 'PathOfBuilding',
	},
	urls: [
		'https://github.com/PathOfBuildingCommunity/PathOfBuilding/releases/download/v{version}/PathOfBuildingCommunity-Setup.exe',
	],
});
