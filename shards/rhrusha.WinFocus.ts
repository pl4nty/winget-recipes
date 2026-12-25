export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'rhrusha',
		repo: 'winfocus',
	},
	urls: ['https://github.com/rhrusha/winfocus/releases/download/v{version}/winfocus.exe'],
});
