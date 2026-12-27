export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'flyingpie',
		repo: 'windows-terminal-quake',
		method: 'api-list',
		kind: 'prerelease',
		tagRegex: /^v(?=\d)/,
	},
	urls: [
		'https://github.com/flyingpie/windows-terminal-quake/releases/download/v{version}/win-x64_self-contained.zip',
	],
});
