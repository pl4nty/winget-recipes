export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'hbread00',
		repo: 'gdman',
	},
	urls: [
		'https://github.com/hbread00/gdman/releases/download/{github.rawTag}/GDMan-windows_x64.zip',
	],
});
