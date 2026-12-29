export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'grishachev',
		repo: 'Thermiqra',
	},
	urls: [
		'https://github.com/grishachev/Thermiqra/releases/download/v{version}/Thermiqra_Setup_{version}.exe',
	],
});
