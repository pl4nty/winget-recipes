export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'OpenWhispr',
		repo: 'openwhispr',
	},
	urls: [
		'https://github.com/OpenWhispr/openwhispr/releases/download/v{version}/OpenWhispr-Setup-{version}.exe',
	],
});
