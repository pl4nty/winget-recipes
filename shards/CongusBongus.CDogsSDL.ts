export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'cxong',
		repo: 'cdogs-sdl',
	},
	urls: [
		'https://github.com/cxong/cdogs-sdl/releases/download/{github.rawTag}/C-Dogs.SDL-{version}-win32.exe',
		'https://github.com/cxong/cdogs-sdl/releases/download/{github.rawTag}/C-Dogs.SDL-{version}-win32.zip',
	],
});
