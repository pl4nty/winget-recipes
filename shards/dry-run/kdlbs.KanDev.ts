export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'kdlbs',
		repo: 'kandev',
		method: 'api-list',
		kind: 'all',
	},
	urls: [
		'https://github.com/kdlbs/kandev/releases/download/v{version}/kandev-desktop-windows-x64-Kandev_{version}_x64-setup.exe',
	],
});
