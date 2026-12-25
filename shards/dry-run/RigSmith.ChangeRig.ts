export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'rigsmith',
		repo: 'rigsmith',
	},
	urls: [
		'https://github.com/rigsmith/rigsmith/releases/download/v{version}/changerig_{version}_windows_amd64.zip',
		'https://github.com/rigsmith/rigsmith/releases/download/v{version}/changerig_{version}_windows_arm64.zip',
	],
});
