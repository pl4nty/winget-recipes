export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'kimch0627',
		repo: 'windows-ime-badge',
	},
	urls: [
		'https://github.com/kimch0627/windows-ime-badge/releases/download/v{version}/ImeBadge-Setup-{version}-x64.exe',
		'https://github.com/kimch0627/windows-ime-badge/releases/download/v{version}/ImeBadge-Setup-{version}-arm64.exe',
	],
});
