export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'Jawollo07',
		repo: 'SPL',
	},
	urls: [
		'https://github.com/Jawollo07/SPL/releases/download/v{version}/SPL-v{version}-win-x64.zip',
	],
});
