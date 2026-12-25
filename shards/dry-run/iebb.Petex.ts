export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'iebb',
		repo: 'petex',
	},
	urls: ['https://github.com/iebb/petex/releases/download/v{version}/Petex-{version}-win-x64.exe'],
});
