export default defineShard({
	strategy: 'sort-versions',
	sortVersions: {
		url: 'https://www.raidrive.com/update/check',
		regex: /RaiDrive_(\d+(?:\.\d+)+)_x86\.exe/i,
	},
	urls: [
		'https://app.raidrive.com/download/raidrive/release/RaiDrive_{version}_x86.exe',
		'https://app.raidrive.com/download/raidrive/release/RaiDrive_{version}_x64.exe',
		'https://app.raidrive.com/download/raidrive/release/RaiDrive_{version}_arm64.exe',
		'https://app.raidrive.com/download/raidrive/release/RaiDrive_{version}_x86.msi',
		'https://app.raidrive.com/download/raidrive/release/RaiDrive_{version}_x64.msi',
		'https://app.raidrive.com/download/raidrive/release/RaiDrive_{version}_arm64.msi',
	],
});
