export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'lycheeverse',
		repo: 'lychee',
		tagRegex: /^lychee-v/,
	},
	urls: [
		'https://github.com/lycheeverse/lychee/releases/download/{github.rawTag}/lychee-x86_64-pc-windows-msvc.zip',
	],
});
