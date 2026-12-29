export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'khanhtd36',
		repo: 'tuxedo',
		tagRegex: /^fork-v/,
	},
	urls: [
		'https://github.com/khanhtd36/tuxedo/releases/download/{github.rawTag}/tuxedo-fork-v{version}-x86_64-pc-windows-msvc.zip',
	],
});
