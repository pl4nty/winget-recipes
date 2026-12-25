export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'bearlyplayz',
		repo: 'windeskctl',
	},
	version: '{version}.0',
	urls: [
		'https://github.com/bearlyplayz/windeskctl/releases/download/{github.rawTag}/windeskctl.exe',
	],
});
