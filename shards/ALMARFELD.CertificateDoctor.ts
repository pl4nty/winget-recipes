export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'AlinTibi',
		repo: 'CertificateDoctor',
	},
	urls: [
		'https://github.com/AlinTibi/CertificateDoctor/releases/download/v{version}/CertificateDoctor-v{version}-win-x64.zip',
	],
});
