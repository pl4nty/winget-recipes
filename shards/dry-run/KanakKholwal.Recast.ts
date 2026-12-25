export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'kanakkholwal',
		repo: 'recast',
	},
	urls: [
		'https://github.com/kanakkholwal/recast/releases/download/v{version}/Recast_{version}_x64-setup.exe',
	],
});
