export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'marko-koljancic',
		repo: 'solarxy',
	},
	urls: [
		'https://github.com/marko-koljancic/solarxy/releases/download/v{version}/solarxy-x86_64-pc-windows-msvc.msi',
	],
});
