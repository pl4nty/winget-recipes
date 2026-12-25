export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'SmilyOrg',
		repo: 'screenmqtt',
	},
	urls: [
		'https://github.com/SmilyOrg/screenmqtt/releases/download/{github.rawTag}/screenmqtt-{version}.zip',
	],
});
