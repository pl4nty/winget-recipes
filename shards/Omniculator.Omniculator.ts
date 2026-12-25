export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'turtle170',
		repo: 'Omniculator',
	},
	urls: ['https://github.com/turtle170/Omniculator/releases/download/v{version}/omniculator.exe'],
});
