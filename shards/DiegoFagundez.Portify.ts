export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'dfagundez',
		repo: 'portify',
	},
	urls: [
		'https://github.com/dfagundez/portify/releases/download/{github.rawTag}/Portify_{version}_x64-setup.exe',
		'https://github.com/dfagundez/portify/releases/download/{github.rawTag}/Portify_{version}_x64_en-US.msi',
	],
});
