export default defineShard({
	strategy: 'github-release',
	github: {
		owner: '2218164692',
		repo: 'Frida-GUI-Helper',
	},
	urls: [
		'https://github.com/2218164692/Frida-GUI-Helper/releases/download/v{version}/Frida-GUI-Helper-v{version}-windows-amd64-setup.exe',
	],
});
