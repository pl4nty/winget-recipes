export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'Kesomannen',
		repo: 'gale',
	},
	urls: [
		'https://github.com/Kesomannen/gale/releases/download/{version}/Gale_{version}_x64_en-US.msi',
	],
});
