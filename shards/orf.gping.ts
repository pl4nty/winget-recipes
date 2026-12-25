export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'orf',
		repo: 'gping',
		tagRegex: /^gping-v/,
	},
	urls: [
		'https://github.com/orf/gping/releases/download/{github.rawTag}/gping-Windows-msvc-x86_64.zip',
	],
});
