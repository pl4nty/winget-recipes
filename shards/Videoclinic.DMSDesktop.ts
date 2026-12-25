export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'videoclinic',
		repo: 'dms',
	},
	urls: [
		'https://github.com/videoclinic/dms/releases/download/v{version}/DMS_Desktop_{version}_x64-setup.exe',
	],
});
