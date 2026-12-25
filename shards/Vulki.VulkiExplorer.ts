export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'Rodrgwz',
		repo: 'Vulki',
	},
	urls: ['https://github.com/Rodrgwz/Vulki/releases/download/v{version}/Vulkiinstaller.msi'],
});
