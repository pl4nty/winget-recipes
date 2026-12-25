export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'Schniz',
		repo: 'fnm',
	},
	urls: ['https://github.com/Schniz/fnm/releases/download/v{version}/fnm-windows.zip'],
});
