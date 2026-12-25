export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'Oleafly',
		repo: 'Oleafly',
	},
	urls: [
		'https://github.com/Oleafly/Oleafly/releases/download/v{version}/Oleafly_{version}_x64-setup.exe',
		'https://github.com/Oleafly/Oleafly/releases/download/v{version}/Oleafly_{version}_x64_en-US.msi',
	],
});
