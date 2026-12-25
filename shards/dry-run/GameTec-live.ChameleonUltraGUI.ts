export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'GameTec-live',
		repo: 'ChameleonUltraGUI',
	},
	urls: [
		'https://github.com/GameTec-live/ChameleonUltraGUI/releases/download/{version}/windows-installer.zip',
	],
});
