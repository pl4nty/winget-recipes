export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'jatoran',
		repo: 'swe-mux',
	},
	urls: [
		'https://github.com/jatoran/swe-mux/releases/download/v{version}/swe-mux-{version}-windows-x64-setup.exe',
	],
});
