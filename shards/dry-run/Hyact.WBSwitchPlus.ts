export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'Hyact',
		repo: 'workbuddy-switch-plus',
	},
	urls: [
		'https://github.com/Hyact/workbuddy-switch-plus/releases/download/v{version}/WB-Switch-Plus_{version}_x64-setup.exe',
	],
});
