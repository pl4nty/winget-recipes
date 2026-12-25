export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'normlanguage',
		repo: 'Norm',
	},
	urls: ['https://github.com/normlanguage/Norm/releases/download/v{version}/norm.exe'],
});
