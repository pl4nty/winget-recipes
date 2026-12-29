export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'DibsCodes',
		repo: 'chalkd',
	},
	urls: [
		'https://github.com/DibsCodes/chalkd/releases/download/v{version}/Chalkd-{version}-Setup.exe',
	],
});
