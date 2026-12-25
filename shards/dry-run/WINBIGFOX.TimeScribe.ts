export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'WINBIGFOX',
		repo: 'TimeScribe',
	},
	urls: [
		'https://github.com/WINBIGFOX/TimeScribe/releases/download/v{version}/TimeScribe-{version}-setup.exe',
	],
});
