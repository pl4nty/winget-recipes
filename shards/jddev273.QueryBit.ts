export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'jddev273',
		repo: 'querybit',
	},
	urls: [
		'https://github.com/jddev273/querybit/releases/download/v{version}/querybit-windows-x86_64.exe',
	],
});
