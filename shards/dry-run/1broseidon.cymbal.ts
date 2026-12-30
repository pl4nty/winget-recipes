export default defineShard({
	strategy: 'github-release',
	github: {
		owner: '1broseidon',
		repo: 'cymbal',
	},
	urls: [
		'https://github.com/1broseidon/cymbal/releases/download/v{version}/cymbal_v{version}_windows_x86_64.zip',
	],
});
