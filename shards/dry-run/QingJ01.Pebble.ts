export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'QingJ01',
		repo: 'Pebble',
	},
	urls: [
		'https://github.com/QingJ01/Pebble/releases/download/v{version}/Pebble_{version}_x64-setup.exe',
	],
});
