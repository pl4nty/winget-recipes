export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'BRF-Tech',
		repo: 'filex',
	},
	urls: [
		'https://github.com/BRF-Tech/filex/releases/download/v{version}/filex_{version}_windows_arm64.zip',
		'https://github.com/BRF-Tech/filex/releases/download/v{version}/filex_{version}_windows_x86_64.zip',
	],
});
