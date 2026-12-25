export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'SpikeHD',
		repo: 'swerve',
	},
	urls: [
		'https://github.com/SpikeHD/swerve/releases/download/v{version}/swerve-x86_64-pc-windows-msvc.exe',
		'https://github.com/SpikeHD/swerve/releases/download/v{version}/swerve-aarch64-pc-windows-msvc.exe',
	],
});
