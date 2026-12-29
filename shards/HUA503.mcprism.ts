export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'HUA503',
		repo: 'mcprism',
	},
	urls: [
		'https://github.com/HUA503/mcprism/releases/download/v{version}/mcprism_windows_amd64.zip',
		'https://github.com/HUA503/mcprism/releases/download/v{version}/mcprism_windows_arm64.zip',
	],
});
