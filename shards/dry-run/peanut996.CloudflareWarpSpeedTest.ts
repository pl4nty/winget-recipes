export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'puzige',
		repo: 'CloudflareWarpSpeedTest',
	},
	urls: [
		'https://github.com/puzige/CloudflareWarpSpeedTest/releases/download/v{version}/CloudflareWarpSpeedTest-v{version}-windows-amd64.zip',
	],
});
