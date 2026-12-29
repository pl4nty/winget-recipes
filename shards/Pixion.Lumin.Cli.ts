export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'pixionco',
		repo: 'lumin',
	},
	urls: [
		'https://github.com/pixionco/lumin/releases/download/v{version}/lumin-win-x64.zip',
		'https://github.com/pixionco/lumin/releases/download/v{version}/lumin-win-arm64.zip',
	],
});
