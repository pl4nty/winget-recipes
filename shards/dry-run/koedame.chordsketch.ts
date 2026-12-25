export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'koedame',
		repo: 'chordsketch',
	},
	urls: [
		'https://github.com/koedame/chordsketch/releases/download/v{version}/chordsketch-v{version}-x86_64-pc-windows-msvc.zip',
	],
});
