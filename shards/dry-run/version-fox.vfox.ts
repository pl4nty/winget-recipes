export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'version-fox',
		repo: 'vfox',
	},
	urls: [
		'https://github.com/version-fox/vfox/releases/download/v{version}/vfox_{version}_windows_setup_i386.exe',
		'https://github.com/version-fox/vfox/releases/download/v{version}/vfox_{version}_windows_setup_x86_64.exe',
		'https://github.com/version-fox/vfox/releases/download/v{version}/vfox_{version}_windows_setup_aarch64.exe',
		'https://github.com/version-fox/vfox/releases/download/v{version}/vfox_{version}_windows_i386.zip',
		'https://github.com/version-fox/vfox/releases/download/v{version}/vfox_{version}_windows_x86_64.zip',
		'https://github.com/version-fox/vfox/releases/download/v{version}/vfox_{version}_windows_aarch64.zip',
	],
});
