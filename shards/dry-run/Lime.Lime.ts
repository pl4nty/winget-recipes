export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'limecloud',
		repo: 'lime',
	},
	urls: ['https://github.com/limecloud/lime/releases/download/v{version}/Lime-{version}.Setup.exe'],
});
