export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'flyingpie',
		repo: 'windows-terminal-quake',
	},
	urls: [
		'https://github.com/flyingpie/windows-terminal-quake/releases/download/{github.rawTag}/win-x64_self-contained.zip',
	],
});
