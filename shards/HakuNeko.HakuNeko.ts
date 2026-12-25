export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'manga-download',
		repo: 'hakuneko',
	},
	urls: [
		'https://github.com/manga-download/hakuneko/releases/download/{github.rawTag}/hakuneko-desktop_{version}_windows-setup_amd64.exe',
		'https://github.com/manga-download/hakuneko/releases/download/{github.rawTag}/hakuneko-desktop_{version}_windows-setup_i386.exe',
	],
});
