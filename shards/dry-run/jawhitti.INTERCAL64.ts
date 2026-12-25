export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'PLEASE-ABSTAIN',
		repo: 'INTERCAL64',
	},
	urls: [
		'https://github.com/PLEASE-ABSTAIN/INTERCAL64/releases/download/v{version}/intercal64-{version}-win-x64-setup.exe',
	],
});
