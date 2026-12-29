export default defineShard({
	strategy: 'sourceforge',
	sourceforge: {
		method: 'rss',
		project: 'echoes',
		file: 'Install-echoes-{version}-Win64.exe',
	},
	urls: [
		'https://sourceforge.net/projects/echoes/files/Windows%20binaries/Install-echoes-{version}-Win64.exe/download',
	],
});
