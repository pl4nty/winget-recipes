export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'dumkin',
		repo: 'k10s',
	},
	urls: [
		'https://github.com/dumkin/k10s/releases/download/v{version}/k10s-{version}-windows-x64-setup.exe',
	],
});
