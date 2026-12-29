export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'ahm3d-karim',
		repo: 'ferryfile',
	},
	urls: [
		'https://github.com/ahm3d-karim/ferryfile/releases/download/v{version}/Ferryfile_{version}_x64-setup.exe',
	],
});
