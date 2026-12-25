export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://looking-glass.io/downloads',
		regex: /\/artifact\/(B\d+(?:\.\d+)*)\/host/i,
	},
	urls: ['https://looking-glass.io/artifact/{version}/host'],
	releaseNotes: {
		source: 'github',
		owner: 'gnif',
		repo: 'LookingGlass',
		tag: '{version}',
	},
});
