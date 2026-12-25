export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'Mibuw',
		repo: 'miPDFsign-Community',
	},
	urls: [
		'https://github.com/Mibuw/miPDFsign-Community/releases/download/v{version}/miPDFsignCommunity_Setup_{version}.exe',
	],
});
