export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'sluicesync',
		repo: 'sluice',
	},
	urls: [
		'https://github.com/sluicesync/sluice/releases/download/v{version}/sluice_{version}_Windows_arm64.zip',
		'https://github.com/sluicesync/sluice/releases/download/v{version}/sluice_{version}_Windows_x86_64.zip',
	],
});
