export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'tnodir',
		repo: 'fort',
	},
	urls: [
		'https://github.com/tnodir/fort/releases/download/v{version}/FortFirewall-{version}-windows-x86.exe',
		'https://github.com/tnodir/fort/releases/download/v{version}/FortFirewall-{version}-windows10-x86_64.exe',
		'https://github.com/tnodir/fort/releases/download/v{version}/FortFirewall-{version}-windows10-arm64.exe',
	],
});
