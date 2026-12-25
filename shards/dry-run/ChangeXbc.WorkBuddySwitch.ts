export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'changexbc',
		repo: 'workbuddy-switch',
	},
	urls: [
		'https://github.com/changexbc/workbuddy-switch/releases/download/v{version}/workbuddy-switch_{version}_x64-setup.exe',
	],
});
