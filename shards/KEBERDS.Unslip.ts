export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'ItsBreeze',
		repo: 'unslip-releases',
	},
	urls: [
		'https://github.com/ItsBreeze/unslip-releases/releases/download/v{version}/Unslip.exe',
	],
});
