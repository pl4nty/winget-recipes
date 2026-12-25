export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'udit-001',
		repo: 'pharos',
	},
	urls: [
		'https://github.com/udit-001/pharos/releases/download/v{version}/pharos_{version}_windows_amd64.exe',
		'https://github.com/udit-001/pharos/releases/download/v{version}/pharos_{version}_windows_arm64.exe',
	],
});
