export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'HKUDS',
		repo: 'DeepTutor',
	},
	urls: [
		'https://github.com/HKUDS/DeepTutor/releases/download/v{version}/Open-DeepTutor-Windows-Setup.exe',
	],
});
