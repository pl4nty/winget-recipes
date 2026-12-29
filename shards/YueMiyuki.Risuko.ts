export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'YueMiyuki',
		repo: 'Risuko',
	},
	urls: [
		'https://github.com/YueMiyuki/Risuko/releases/download/v{version}/Risuko_{version}_win32_ia32.setup.exe',
		'https://github.com/YueMiyuki/Risuko/releases/download/v{version}/Risuko_{version}_win32_x64.setup.exe',
	],
});
