export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'larevuegeek',
		repo: 'rustmusic-desktop',
	},
	urls: [
		'https://github.com/larevuegeek/rustmusic-desktop/releases/download/v{version}/rustmusic_{version}_x64-setup.exe',
	],
});
