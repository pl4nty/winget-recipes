export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'angryip',
		repo: 'ipscan',
	},
	urls: [
		'https://github.com/angryip/ipscan/releases/download/{github.rawTag}/ipscan-{version}-setup.exe',
	],
});
