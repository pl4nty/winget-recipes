export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'getuncaged',
		repo: 'uncaged',
	},
	urls: [
		'https://github.com/getuncaged/uncaged/releases/download/v{version}/Uncaged-windows-x86_64-setup.exe',
		'https://github.com/getuncaged/uncaged/releases/download/v{version}/Uncaged-windows-aarch64-setup.exe',
	],
});
