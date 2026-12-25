export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'buyukakyuz',
		repo: 'install-nothing',
	},
	urls: [
		'https://github.com/buyukakyuz/install-nothing/releases/download/{github.rawTag}/install-nothing-windows-x86_64.exe',
	],
});
