export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'logseq',
		repo: 'logseq',
	},
	urls: [
		'https://github.com/logseq/logseq/releases/download/{version}/Logseq-win-x64-{version}-nsis.exe',
		'https://github.com/logseq/logseq/releases/download/{version}/Logseq-win-arm64-{version}-nsis.exe',
	],
});
