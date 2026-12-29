export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'olamide226',
		repo: 'avar',
	},
	urls: [
		'https://github.com/olamide226/avar/releases/download/v{version}/avar_{version}_windows_arm64.zip',
		'https://github.com/olamide226/avar/releases/download/v{version}/avar_{version}_windows_amd64.zip',
	],
});
