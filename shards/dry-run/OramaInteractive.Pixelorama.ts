export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'Orama-Interactive',
		repo: 'Pixelorama',
	},
	urls: [
		'https://github.com/Orama-Interactive/Pixelorama/releases/download/v{version}/Pixelorama-Windows-32bit.zip',
		'https://github.com/Orama-Interactive/Pixelorama/releases/download/v{version}/Pixelorama-Windows-64bit.zip',
		'https://github.com/Orama-Interactive/Pixelorama/releases/download/v{version}/Pixelorama_v{version}_setup.exe',
	],
});
