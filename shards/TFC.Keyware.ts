export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'notomar2014-ui',
		repo: 'keyware',
	},
	urls: [
		'https://github.com/notomar2014-ui/keyware/releases/download/v{version}/Keyware.exe',
	],
});
