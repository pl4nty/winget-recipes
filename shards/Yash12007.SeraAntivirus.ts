export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'Yash12007',
		repo: 'Sera',
	},
	version: '{version}.0',
	urls: [
		'https://github.com/Yash12007/Sera/releases/download/v{version}/SERA_ANTIVIRUS_{version}.exe',
	],
});
