export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'ripose-jp',
		repo: 'Memento',
	},
	urls: [
		'https://github.com/ripose-jp/Memento/releases/download/v{version}/Memento_Windows_x86_64_Installer.exe',
	],
});
