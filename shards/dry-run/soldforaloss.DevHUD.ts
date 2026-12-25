export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'soldforaloss',
		repo: 'dev-hud',
	},
	urls: [
		'https://github.com/soldforaloss/dev-hud/releases/download/v{version}/dev-hud_{version}_x64-setup.exe',
	],
});
