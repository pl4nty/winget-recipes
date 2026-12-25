export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'Scighost',
		repo: 'Starward',
	},
	urls: [
		'https://github.com/Scighost/Starward/releases/download/{version}/Starward_Setup_{version}_x64.exe',
	],
});
