export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'lyswhut',
		repo: 'lx-music-desktop',
	},
	urls: [
		'https://github.com/lyswhut/lx-music-desktop/releases/download/v{version}/lx-music-desktop-v{version}-x64-Setup.exe',
		'https://github.com/lyswhut/lx-music-desktop/releases/download/v{version}/lx-music-desktop-v{version}-arm64-Setup.exe',
	],
});
