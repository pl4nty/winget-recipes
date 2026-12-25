export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'nearai',
		repo: 'ironclaw',
		tagRegex: /^ironclaw-v/,
	},
	urls: [
		'https://github.com/nearai/ironclaw/releases/download/{github.rawTag}/ironclaw-x86_64-pc-windows-msvc.msi',
	],
});
