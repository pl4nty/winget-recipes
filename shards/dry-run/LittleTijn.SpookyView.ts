export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'littletijn',
		repo: 'spooky-view',
	},
	urls: [
		'https://github.com/littletijn/spooky-view/releases/download/v{version}/SpookyView_{version}_x86_Portable.exe',
		'https://github.com/littletijn/spooky-view/releases/download/v{version}/SpookyView_{version}_x64_Portable.exe',
		'https://github.com/littletijn/spooky-view/releases/download/v{version}/SpookyView_{version}_ARM64_Portable.exe',
		'https://github.com/littletijn/spooky-view/releases/download/v{version}/SpookyView_{version}_x86_Installer.msi',
		'https://github.com/littletijn/spooky-view/releases/download/v{version}/SpookyView_{version}_x64_Installer.msi',
		'https://github.com/littletijn/spooky-view/releases/download/v{version}/SpookyView_{version}_ARM64_Installer.msi',
	],
});
