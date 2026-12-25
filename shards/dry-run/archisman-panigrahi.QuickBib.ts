export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'archisman-panigrahi',
		repo: 'QuickBib',
	},
	urls: [
		'https://github.com/archisman-panigrahi/QuickBib/releases/download/v{version}/QuickBib-Installer-v{version}-x64.exe',
		'https://github.com/archisman-panigrahi/QuickBib/releases/download/v{version}/QuickBib-Installer-v{version}-arm64.exe',
	],
});
