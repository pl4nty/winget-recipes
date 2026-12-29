export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'Benfranklinms',
		repo: 'Glint',
	},
	urls: [
		'https://github.com/Benfranklinms/Glint/releases/download/v{version}/Glint.exe',
	],
});
