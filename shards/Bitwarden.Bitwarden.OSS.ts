export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'bitwarden',
		repo: 'clients',
		method: 'api-sort',
		tagRegex: /^desktop-v/,
		perPage: 100,
	},
	urls: [
		'https://github.com/bitwarden/clients/releases/download/{github.rawTag}/oss-Bitwarden-Installer-{version}.exe',
		'https://github.com/bitwarden/clients/releases/download/{github.rawTag}/oss-Bitwarden-Portable-{version}.exe',
		'https://github.com/bitwarden/clients/releases/download/{github.rawTag}/oss-Bitwarden-{version}-ia32.appx',
		'https://github.com/bitwarden/clients/releases/download/{github.rawTag}/oss-Bitwarden-{version}-x64.appx',
		'https://github.com/bitwarden/clients/releases/download/{github.rawTag}/oss-Bitwarden-{version}-arm64.appx',
	],
});
