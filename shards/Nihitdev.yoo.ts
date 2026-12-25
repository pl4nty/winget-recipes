export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'nihitdev',
		repo: 'yo-cli',
	},
	urls: [
		'https://github.com/nihitdev/yo-cli/releases/download/{github.rawTag}/yoo-windows-x86_64.exe',
	],
});
