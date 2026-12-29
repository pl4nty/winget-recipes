export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'marcelheidebrecht',
		repo: 'unsit',
	},
	urls: [
		'https://github.com/marcelheidebrecht/unsit/releases/download/v{version}/unsit_windows_amd64.zip',
	],
});
