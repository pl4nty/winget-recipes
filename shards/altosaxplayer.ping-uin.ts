export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'altosaxplayer',
		repo: 'ping-uin',
	},
	urls: [
		'https://github.com/altosaxplayer/ping-uin/releases/download/{github.rawTag}/ping-uin-windows-x86_64.zip',
	],
});
