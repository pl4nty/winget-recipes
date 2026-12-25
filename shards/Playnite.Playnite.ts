export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'JosefNemec',
		repo: 'Playnite',
	},
	urls: [
		'https://github.com/JosefNemec/Playnite/releases/download/{github.rawTag}/Playnite{version|.|}.exe',
	],
});
