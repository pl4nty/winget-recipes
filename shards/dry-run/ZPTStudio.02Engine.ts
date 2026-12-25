export default defineShard({
	strategy: 'github-release',
	github: {
		owner: '02engine',
		repo: 'desktop',
	},
	urls: [
		'https://github.com/02engine/desktop/releases/download/v{version}/02Engine-Setup-{version}-ia32.exe',
		'https://github.com/02engine/desktop/releases/download/v{version}/02Engine-Setup-{version}-x64.exe',
		'https://github.com/02engine/desktop/releases/download/v{version}/02Engine-Setup-{version}-arm64.exe',
	],
});
