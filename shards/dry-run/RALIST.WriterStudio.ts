export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'RALIST',
		repo: 'writer-studio-releases',
	},
	urls: [
		'https://github.com/RALIST/writer-studio-releases/releases/download/v{version}/Writer-Studio-{version}-windows-amd64-installer.exe',
	],
});
