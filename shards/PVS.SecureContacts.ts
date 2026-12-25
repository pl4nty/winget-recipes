export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'Provectus-Software-GmbH',
		repo: 'SCA_Desktop_Releases',
	},
	urls: [
		'https://github.com/Provectus-Software-GmbH/SCA_Desktop_Releases/releases/download/{github.rawTag}/SecureContacts-{version}.msi',
	],
});
