export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'SpaceTimee',
		repo: 'Sheas-Cealer',
	},
	urls: [
		'https://github.com/SpaceTimee/Sheas-Cealer/releases/download/{version}/Sheas-Cealer-Setup-{version}.exe',
	],
});
