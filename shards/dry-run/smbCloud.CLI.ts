export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'smbcloudXYZ',
		repo: 'smbcloud-cli',
		method: 'api-sort',
		tagRegex: /^v?(?=\d)/,
		perPage: 100,
	},
	urls: [
		'https://github.com/smbcloudXYZ/smbcloud-cli/releases/download/v{version}/smb-win-amd64.exe',
		'https://github.com/smbcloudXYZ/smbcloud-cli/releases/download/v{version}/smb-win-arm64.exe',
	],
});
