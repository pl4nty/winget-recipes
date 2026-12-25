export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'loft-sh',
		repo: 'devpod',
	},
	urls: [
		'https://github.com/loft-sh/devpod/releases/download/v{version}/DevPod_{version}_x64-setup.exe',
		'https://github.com/loft-sh/devpod/releases/download/v{version}/DevPod_windows_x64_en-US.msi',
	],
});
