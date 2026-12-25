export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'Rafostar',
		repo: 'clapper',
	},
	urls: ['https://github.com/Rafostar/clapper/releases/download/{version}/clapper-win-x86_64.zip'],
});
