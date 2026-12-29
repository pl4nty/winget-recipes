export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'mpv-player',
		repo: 'mpv',
	},
	urls: [
		'https://github.com/mpv-player/mpv/releases/download/v{version}/mpv-v{version}-x86_64-w64-mingw32-full.zip',
		'https://github.com/mpv-player/mpv/releases/download/v{version}/mpv-v{version}-aarch64-w64-mingw32-full.zip',
	],
});
