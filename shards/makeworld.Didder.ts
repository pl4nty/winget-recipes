export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'makew0rld',
		repo: 'didder',
	},
	urls: [
		{
			url: 'https://github.com/makew0rld/didder/releases/download/{github.rawTag}/didder_{version}_windows_32-bit.exe',
			overrides: {
				Architecture: 'x86',
			},
		},
		{
			url: 'https://github.com/makew0rld/didder/releases/download/{github.rawTag}/didder_{version}_windows_64-bit.exe',
			overrides: {
				Architecture: 'x64',
			},
		},
		{
			url: 'https://github.com/makew0rld/didder/releases/download/{github.rawTag}/didder_{version}_windows_armv7.exe',
			overrides: {
				Architecture: 'arm',
			},
		},
		{
			url: 'https://github.com/makew0rld/didder/releases/download/{github.rawTag}/didder_{version}_windows_arm64.exe',
			overrides: {
				Architecture: 'arm64',
			},
		},
	],
});
