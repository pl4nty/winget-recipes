export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'kabyledtr',
		repo: 'basilisk-releases',
	},
	urls: [
		'https://github.com/kabyledtr/basilisk-releases/releases/download/v{version}/Basilisk-Setup-win-{version}-x64.exe',
	],
});
