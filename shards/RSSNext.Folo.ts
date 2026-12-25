export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'RSSNext',
		repo: 'Folo',
		tagRegex: /^desktop\/v/,
	},
	urls: [
		'https://github.com/RSSNext/Folo/releases/download/{github.rawTag}/Folo-{version}-windows-x64.exe',
	],
});
