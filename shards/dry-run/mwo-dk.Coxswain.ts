export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'mwo-dk',
		repo: 'coxswain',
	},
	urls: [
		'https://github.com/mwo-dk/coxswain/releases/download/v{version}/Coxswain_{version}_x64-setup.exe',
		'https://github.com/mwo-dk/coxswain/releases/download/v{version}/Coxswain_{version}_arm64-setup.exe',
	],
});
