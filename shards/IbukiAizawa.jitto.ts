export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'ibuki-aizawa',
		repo: 'jitto',
	},
	urls: [
		'https://github.com/ibuki-aizawa/jitto/releases/download/v{version}/jitto-windows-amd64.exe',
	],
});
