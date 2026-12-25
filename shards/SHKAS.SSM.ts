export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'iiSHKAS',
		repo: 'SHKAS-STREAM-MANAGER',
	},
	urls: [
		'https://github.com/iiSHKAS/SHKAS-STREAM-MANAGER/releases/download/{github.rawTag}/SSM.exe',
	],
});
