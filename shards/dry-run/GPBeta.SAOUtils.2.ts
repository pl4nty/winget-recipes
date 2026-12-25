export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'NERvGear',
		repo: 'SAO-Utils',
	},
	version: '{version}.0',
	urls: [
		'https://github.com/NERvGear/SAO-Utils/releases/download/{github.rawTag}/sao_utils_2_setup_{version}.2.exe',
	],
});
