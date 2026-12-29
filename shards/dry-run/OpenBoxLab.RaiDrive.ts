export default defineShard({
	strategy: async () => {
		const installed = '2023.9.209';
		const { LatestVersion: version } = await Anthelion.ky
			.post('https://www.raidrive.com/update/check', {
				json: {
					product: 'RaiDrive',
					plan: '',
					version: installed,
					createdAt: new Date().toISOString().slice(0, 10),
				},
			})
			.json<{ LatestVersion: string }>();

		return { version };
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
