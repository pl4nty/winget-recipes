export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'tiny-craft',
		repo: 'tiny-rdm',
	},
	urls: [
		'https://github.com/tiny-craft/tiny-rdm/releases/download/v{version}/TinyRDM_Setup_{version}_windows_x64.exe',
		'https://github.com/tiny-craft/tiny-rdm/releases/download/v{version}/TinyRDM_Setup_{version}_windows_arm64.exe',
	],
});
