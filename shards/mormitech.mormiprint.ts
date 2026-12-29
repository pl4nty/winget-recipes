export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'mormitech',
		repo: 'mormiprint',
	},
	urls: [
		'https://github.com/mormitech/mormiprint/releases/download/v{version}/mormiprint-setup-{version}-windows-x64.exe',
	],
});
