export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'qishibo',
		repo: 'AnotherRedisDesktopManager',
	},
	urls: [
		'https://github.com/qishibo/AnotherRedisDesktopManager/releases/download/v{version}/Another-Redis-Desktop-Manager-win-{version}-x64.exe',
	],
});
