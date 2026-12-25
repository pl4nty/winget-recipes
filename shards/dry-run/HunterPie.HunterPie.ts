export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'HunterPie',
		repo: 'HunterPie',
	},
	urls: ['https://github.com/HunterPie/HunterPie/releases/download/v{version}/{version}.zip'],
});
