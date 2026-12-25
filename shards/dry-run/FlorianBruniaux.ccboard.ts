export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'FlorianBruniaux',
		repo: 'ccboard',
	},
	urls: [
		'https://github.com/FlorianBruniaux/ccboard/releases/download/v{version}/ccboard-windows-x86_64.exe.zip',
	],
});
