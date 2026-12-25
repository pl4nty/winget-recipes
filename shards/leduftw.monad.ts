export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'leduftw',
		repo: 'monad',
	},
	urls: [
		'https://github.com/leduftw/monad/releases/download/{github.rawTag}/monad-windows-arm64.zip',
		'https://github.com/leduftw/monad/releases/download/{github.rawTag}/monad-windows-x64.zip',
	],
});
