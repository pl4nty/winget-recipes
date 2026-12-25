export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'lencx',
		repo: 'Noi',
	},
	urls: ['https://github.com/lencx/Noi/releases/download/v{version}/Noi-{version}.Setup.exe'],
});
