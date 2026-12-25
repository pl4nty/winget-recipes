export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'cyberbotics',
		repo: 'webots',
	},
	urls: [
		'https://github.com/cyberbotics/webots/releases/download/{version}/webots-{version}_setup.exe',
	],
});
