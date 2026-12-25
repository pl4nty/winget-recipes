export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'aserto-dev',
		repo: 'check2decision',
	},
	urls: [
		'https://github.com/aserto-dev/check2decision/releases/download/{github.rawTag}/check2decision-windows-amd64.zip',
	],
});
