export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'DJSweder',
		repo: 'MetaRekordFixer',
	},
	urls: [
		'https://github.com/DJSweder/MetaRekordFixer/releases/download/{github.rawTag}/metarekordfixer-{version}-win64-setup.exe',
	],
});
