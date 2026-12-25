export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'gaoyangz77',
		repo: 'rivonclaw',
	},
	urls: [
		'https://github.com/gaoyangz77/rivonclaw/releases/download/v{version}/TK-Copilot.Setup.{version}.exe',
	],
});
