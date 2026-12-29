export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'openrdap',
		repo: 'rdap',
	},
	urls: [
		'https://github.com/openrdap/rdap/releases/download/v{version}/rdap-windows-amd64.exe.zip',
		'https://github.com/openrdap/rdap/releases/download/v{version}/rdap-windows-386.exe.zip',
	],
});
