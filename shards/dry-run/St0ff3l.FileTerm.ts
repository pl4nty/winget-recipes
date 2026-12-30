export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'St0ff3l',
		repo: 'fileterm',
	},
	urls: [
		'https://github.com/St0ff3l/fileterm/releases/download/v{version}/FileTerm-{version}-windows-x64-setup.exe',
		'https://github.com/St0ff3l/fileterm/releases/download/v{version}/FileTerm-{version}-windows-arm64-setup.exe',
	],
});
