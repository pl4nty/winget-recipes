export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://pathfinder.aiventure-studios.com/download/',
		regex: /(\d+(?:\.\d+)+)\/Pathfinder-Studio-\d+(?:\.\d+)+-Windows-x64\.msi/i,
	},
	urls: [
		'https://downloads.aiventure-studios.com/pathfinder/{version}/Pathfinder-Studio-{version}-Windows-x64.msi',
	],
});
