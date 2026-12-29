export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'rock-zhang',
		repo: 'Shui',
	},
	urls: [
		'https://github.com/rock-zhang/Shui/releases/download/v{version}/Shui_{version}_x64-setup.exe',
		'https://github.com/rock-zhang/Shui/releases/download/v{version}/Shui_{version}_arm64-setup.exe',
		'https://github.com/rock-zhang/Shui/releases/download/v{version}/Shui_{version}_x86-setup.exe',
	],
});
