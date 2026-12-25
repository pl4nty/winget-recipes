export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'ViRb3',
		repo: 'wgcf',
	},
	urls: [
		'https://github.com/ViRb3/wgcf/releases/download/v{version}/wgcf_{version}_windows_386.exe',
		'https://github.com/ViRb3/wgcf/releases/download/v{version}/wgcf_{version}_windows_amd64.exe',
		'https://github.com/ViRb3/wgcf/releases/download/v{version}/wgcf_{version}_windows_arm64.exe',
	],
});
