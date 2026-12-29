export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'orthant-app',
		repo: 'orthant',
	},
	urls: [
		'https://github.com/orthant-app/orthant/releases/download/v{version}/Orthant-{version}-setup.exe',
	],
});
