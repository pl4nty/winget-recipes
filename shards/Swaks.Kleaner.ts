export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'Swaksm',
		repo: 'Kleaner',
	},
	urls: [
		'https://github.com/Swaksm/Kleaner/releases/download/v{version}/kleaner-setup.exe',
		'https://github.com/Swaksm/Kleaner/releases/download/v{version}/kleaner.exe',
	],
});
