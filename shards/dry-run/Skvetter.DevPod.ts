export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'skevetter',
		repo: 'devpod',
	},
	urls: ['https://github.com/skevetter/devpod/releases/download/v{version}/DevPod_windows_x64.msi'],
});
