export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'ShahFaisalGfG',
		repo: 'gfgLock',
	},
	urls: [
		'https://github.com/ShahFaisalGfG/gfgLock/releases/download/v{version}/gfgLock_{version}_user_installer.exe',
		'https://github.com/ShahFaisalGfG/gfgLock/releases/download/v{version}/gfgLock_{version}_system_installer.exe',
	],
});
