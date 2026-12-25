export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'User123456789-0',
		repo: 'Keyboard-mouse-interaction',
	},
	urls: [
		'https://github.com/User123456789-0/Keyboard-mouse-interaction/releases/download/v{version}/Keyboard-Mouse-Interaction-Setup-{version}.exe',
	],
});
