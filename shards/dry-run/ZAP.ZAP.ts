export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'zaproxy',
		repo: 'zaproxy',
	},
	urls: [
		'https://github.com/zaproxy/zaproxy/releases/download/v{version}/ZAP_{version|.|_}_windows.exe',
	],
});
