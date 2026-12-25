export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'syrizelink',
		repo: 'OpenFic',
	},
	urls: [
		'https://github.com/syrizelink/OpenFic/releases/download/v{version}/OpenFic-{version}-win-x86_64-setup.exe',
		'https://github.com/syrizelink/OpenFic/releases/download/v{version}/OpenFic-{version}-win-aarch64-setup.exe',
	],
});
