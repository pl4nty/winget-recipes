export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'Mikedev115',
		repo: 'Aetox-Harness',
	},
	urls: [
		'https://github.com/Mikedev115/Aetox-Harness/releases/download/v{version}/aetox-amd64-installer.exe',
	],
});
