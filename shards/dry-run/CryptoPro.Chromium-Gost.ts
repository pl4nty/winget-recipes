export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'deemru',
		repo: 'Chromium-Gost',
	},
	urls: [
		'https://github.com/deemru/Chromium-Gost/releases/download/{version}/chromium-gost-{version}-windows-386-installer.exe',
		'https://github.com/deemru/Chromium-Gost/releases/download/{version}/chromium-gost-{version}-windows-amd64-installer.exe',
	],
});
