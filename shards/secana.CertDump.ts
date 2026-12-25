export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'secana',
		repo: 'CertDump',
	},
	urls: ['https://github.com/secana/CertDump/releases/download/{github.rawTag}/CertDump.msi'],
});
