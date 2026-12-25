export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'hfiref0x',
		repo: 'WinObjEx64',
	},
	urls: [
		'https://github.com/hfiref0x/WinObjEx64/releases/download/v{version}/WinObjEx64_{version}.zip',
	],
});
