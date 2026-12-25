export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'RongleCat',
		repo: 'grok-app',
	},
	urls: [
		'https://github.com/RongleCat/grok-app/releases/download/v{version}/Grok_{version}_x64-setup.exe',
	],
});
