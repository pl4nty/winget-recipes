export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'ip7z',
		repo: '7zip',
	},
	urls: [
		'https://github.com/ip7z/7zip/releases/download/{version}/7z2606.exe',
		'https://github.com/ip7z/7zip/releases/download/{version}/7z2606-x64.exe',
		'https://github.com/ip7z/7zip/releases/download/{version}/7z2606-arm.exe',
		'https://github.com/ip7z/7zip/releases/download/{version}/7z2606-arm64.exe',
		'https://github.com/ip7z/7zip/releases/download/{version}/7z2606.msi',
		'https://github.com/ip7z/7zip/releases/download/{version}/7z2606-x64.msi',
	],
});
