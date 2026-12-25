export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'orzazade',
		repo: 'gitch',
	},
	urls: [
		'https://github.com/orzazade/gitch/releases/download/v{version}/gitch_{version}_windows_amd64.zip',
		'https://github.com/orzazade/gitch/releases/download/v{version}/gitch_{version}_windows_arm64.zip',
	],
});
