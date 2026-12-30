export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'sonicboom15',
		repo: 'daimon',
	},
	urls: [
		'https://github.com/sonicboom15/daimon/releases/download/{github.rawTag}/daimon_{version}_windows_amd64.zip',
		'https://github.com/sonicboom15/daimon/releases/download/{github.rawTag}/daimon_{version}_windows_arm64.zip',
	],
});
