export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'AlexanderPro',
		repo: 'SmartSystemMenu',
	},
	urls: [
		'https://github.com/AlexanderPro/SmartSystemMenu/releases/download/{github.rawTag}/SmartSystemMenu_v{version}.zip',
	],
});
