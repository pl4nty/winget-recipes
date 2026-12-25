export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'luau-lang',
		repo: 'lute',
	},
	urls: [
		'https://github.com/luau-lang/lute/releases/download/{github.rawTag}/lute-windows-x86_64.zip',
	],
});
