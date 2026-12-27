export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'liberodark',
		repo: 'ODrive',
		method: 'api-sort',
		kind: 'all',
	},
	urls: [
		'https://github.com/liberodark/ODrive/releases/download/{version}/OpenDrive.Setup.{version}.exe',
	],
});
