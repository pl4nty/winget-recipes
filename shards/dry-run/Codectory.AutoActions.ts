export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'Codectory',
		repo: 'AutoActions',
	},
	urls: [
		'https://github.com/Codectory/AutoActions/releases/download/{version}/Release_AutoActions_{version}_x86.zip',
		'https://github.com/Codectory/AutoActions/releases/download/{version}/Release_AutoActions_{version}_x64.zip',
	],
});
