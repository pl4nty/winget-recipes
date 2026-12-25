export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'PeculiarVentures',
		repo: 'fortify-releases',
	},
	urls: [
		'https://github.com/PeculiarVentures/fortify-releases/releases/download/v{version}/Fortify_{version}_x86_en-US.msi',
		'https://github.com/PeculiarVentures/fortify-releases/releases/download/v{version}/Fortify_{version}_x64_en-US.msi',
		'https://github.com/PeculiarVentures/fortify-releases/releases/download/v{version}/Fortify_{version}_x86_de-DE.msi',
		'https://github.com/PeculiarVentures/fortify-releases/releases/download/v{version}/Fortify_{version}_x64_de-DE.msi',
	],
});
