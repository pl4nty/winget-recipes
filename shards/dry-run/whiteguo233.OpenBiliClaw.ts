export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'whiteguo233',
		repo: 'OpenBiliClaw',
		tagRegex: /^openbiliclaw-v/,
	},
	urls: [
		'https://github.com/whiteguo233/OpenBiliClaw/releases/download/{github.rawTag}/OpenBiliClaw-windows-{version}-Setup.exe',
	],
});
