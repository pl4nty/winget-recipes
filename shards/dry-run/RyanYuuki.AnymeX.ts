export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'RyanYuuki',
		repo: 'AnymeX',
	},
	urls: [
		'https://github.com/RyanYuuki/AnymeX/releases/download/v{version}/AnymeX-x86_64-{version}-Installer.exe',
	],
});
