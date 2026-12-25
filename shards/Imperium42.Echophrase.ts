export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'imperium42',
		repo: 'echophrase-releases',
	},
	version: '{version}.0',
	urls: [
		'https://github.com/imperium42/echophrase-releases/releases/download/{github.rawTag}/Echophrase_{version}_x64-setup.exe',
	],
});
