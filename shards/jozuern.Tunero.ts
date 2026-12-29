export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'jozuern',
		repo: 'Tunero',
	},
	urls: [
		'https://github.com/jozuern/Tunero/releases/download/v{version}/Tunero.exe',
	],
});
