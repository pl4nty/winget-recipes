export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'X-T-E-R',
		repo: 'kiki',
		tagRegex: /^kiki-v/,
	},
	urls: [
		'https://github.com/X-T-E-R/kiki/releases/download/{github.rawTag}/Kiki_{version}_x64-setup.exe',
	],
});
