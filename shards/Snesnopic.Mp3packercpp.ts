export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'Snesnopic',
		repo: 'mp3packercpp',
	},
	urls: [
		'https://github.com/Snesnopic/mp3packercpp/releases/download/v{version}/mp3packercpp-windows-x64.zip',
		'https://github.com/Snesnopic/mp3packercpp/releases/download/v{version}/mp3packercpp-windows-x86.zip',
		'https://github.com/Snesnopic/mp3packercpp/releases/download/v{version}/mp3packercpp-windows-arm64.zip',
	],
});
