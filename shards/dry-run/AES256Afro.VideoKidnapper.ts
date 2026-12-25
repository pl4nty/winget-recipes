export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'AES256Afro',
		repo: 'VideoKidnapper',
	},
	urls: [
		'https://github.com/AES256Afro/VideoKidnapper/releases/download/v{version}/VideoKidnapper-Setup-{version}.exe',
	],
});
