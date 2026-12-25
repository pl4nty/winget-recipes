export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'bitwarden',
		repo: 'directory-connector',
	},
	urls: [
		'https://github.com/bitwarden/directory-connector/releases/download/v{version}/Bitwarden-Connector-Portable-{version}.exe',
		'https://github.com/bitwarden/directory-connector/releases/download/v{version}/Bitwarden-Connector-Installer-{version}.exe',
	],
});
