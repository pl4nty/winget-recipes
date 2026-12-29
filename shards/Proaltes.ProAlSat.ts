export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'cenkut',
		repo: 'proalsat-releases',
	},
	urls: [
		'https://github.com/cenkut/proalsat-releases/releases/download/v{version}/ProAlSat-Agent-Setup-{version}.exe',
	],
});
