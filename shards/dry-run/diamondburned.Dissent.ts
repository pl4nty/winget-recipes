export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'diamondburned',
		repo: 'dissent',
	},
	urls: [
		'https://github.com/diamondburned/dissent/releases/download/v{version}/dissent-windows-amd64.exe',
	],
});
