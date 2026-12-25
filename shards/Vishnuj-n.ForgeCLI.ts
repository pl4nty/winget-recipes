export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'Vishnuj-n',
		repo: 'forge',
	},
	urls: ['https://github.com/Vishnuj-n/forge/releases/download/v{version}/forge.exe'],
});
