export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'KevinDoremy',
		repo: 'SearchDeadCode',
	},
	urls: [
		'https://github.com/KevinDoremy/SearchDeadCode/releases/download/v{version}/searchdeadcode-windows-x86_64.exe',
	],
});
