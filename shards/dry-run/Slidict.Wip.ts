export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'slidict',
		repo: 'wip',
	},
	urls: ['https://github.com/slidict/wip/releases/download/v{version}/wip-{version}-win-x64.zip'],
});
