export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'elm',
		repo: 'compiler',
	},
	urls: ['https://github.com/elm/compiler/releases/download/{version}/installer-for-windows.exe'],
});
