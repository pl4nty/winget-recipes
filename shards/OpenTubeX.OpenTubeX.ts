export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'OpenTubeX',
		repo: 'OpenTubeX',
		method: 'api-list',
		tagRegex: /-beta$/,
	},
	urls: [
		'https://github.com/OpenTubeX/OpenTubeX/releases/download/{github.rawTag}/opentubex-{version}-beta-setup-x64.exe',
		'https://github.com/OpenTubeX/OpenTubeX/releases/download/{github.rawTag}/opentubex-{version}-beta-setup-arm64.exe',
	],
});
