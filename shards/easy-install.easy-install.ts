export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'easy-install',
		repo: 'easy-install',
		method: 'api-sort',
	},
	urls: [
		'https://github.com/easy-install/easy-install/releases/download/{github.rawTag}/ei-x86_64-pc-windows-msvc.zip',
	],
});
