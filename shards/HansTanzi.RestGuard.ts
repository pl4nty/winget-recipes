export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'HansTanzi',
		repo: 'RestGuard',
	},
	urls: [
		'https://github.com/HansTanzi/RestGuard/releases/download/v{version}/RestGuard_{version}_x64.exe',
	],
});
