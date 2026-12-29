export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'jamdaniels',
		repo: 'fing',
	},
	urls: [
		'https://github.com/jamdaniels/fing/releases/download/v{version}/Fing_{version}_x64-setup.exe',
	],
});
