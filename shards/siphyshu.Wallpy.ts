export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'siphyshu',
		repo: 'wallpy',
	},
	urls: [
		'https://github.com/siphyshu/wallpy/releases/download/v{version}/wallpy_{version}_windows_arm64.zip',
		'https://github.com/siphyshu/wallpy/releases/download/v{version}/wallpy_{version}_windows_amd64.zip',
	],
});
