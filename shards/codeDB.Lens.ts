export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'codedb-io',
		repo: 'codedb-lens',
	},
	urls: [
		'https://github.com/codedb-io/codedb-lens/releases/download/v{version}/codedb-lens_windows_amd64_setup.exe',
	],
});
