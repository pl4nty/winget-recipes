export default defineShard({
	strategy: 'github-release',
	github: {
		owner: '1broseidon',
		repo: 'ketch',
	},
	urls: [
		'https://github.com/1broseidon/ketch/releases/download/v{version}/ketch_{version}_windows_x86_64.zip',
		'https://github.com/1broseidon/ketch/releases/download/v{version}/ketch_{version}_windows_arm64.zip',
	],
});
