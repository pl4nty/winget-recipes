export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'ThioJoe',
		repo: 'win-svg-thumbs-rust',
	},
	urls: [
		'https://github.com/ThioJoe/win-svg-thumbs-rust/releases/download/{github.rawTag}/SVG-Thumbnail-Extension-Installer_{version}_x64.msi',
		'https://github.com/ThioJoe/win-svg-thumbs-rust/releases/download/{github.rawTag}/SVG-Thumbnail-Extension-Installer_{version}_arm64.msi',
	],
});
