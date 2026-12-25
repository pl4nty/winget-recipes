export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'AutoHotkey',
		repo: 'AutoHotkey',
	},
	urls: [
		'https://github.com/AutoHotkey/AutoHotkey/releases/download/v{version}/AutoHotkey_{version}_setup.exe',
	],
});
