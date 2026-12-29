export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'marcimastro98',
		repo: 'Xenon',
	},
	urls: [
		'https://github.com/marcimastro98/Xenon/releases/download/v{version}/Xenon_{version}_x64-setup.exe',
	],
});
