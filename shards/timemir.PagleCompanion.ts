export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'timemir',
		repo: 'pagle-companion',
	},
	urls: [
		'https://github.com/timemir/pagle-companion/releases/download/v{version}/Pagle.Companion_{version}_x64-setup.exe',
	],
});
