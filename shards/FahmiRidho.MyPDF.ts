export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'fahmiridho07',
		repo: 'mypdf',
	},
	urls: [
		'https://github.com/fahmiridho07/mypdf/releases/download/{github.rawTag}/MyPDF_{version}_x64-setup.exe',
	],
});
