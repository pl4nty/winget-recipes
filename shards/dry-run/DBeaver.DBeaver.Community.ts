export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'dbeaver',
		repo: 'dbeaver',
	},
	urls: [
		'https://github.com/dbeaver/dbeaver/releases/download/{version}/dbeaver-ce-{version}-windows-x86_64.exe',
		'https://github.com/dbeaver/dbeaver/releases/download/{version}/dbeaver-ce-{version}-windows-aarch64.exe',
	],
});
