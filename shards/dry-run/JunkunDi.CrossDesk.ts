export default defineShard({
	strategy: 'github-release',
	version: 'vv{version}',
	github: {
		owner: 'kunkundi',
		repo: 'crossdesk',
		method: 'api-list',
		tagRegex: /^(?=v\d+\.\d+\.\d+-\d{8}$)/,
	},
	urls: [
		'https://github.com/kunkundi/crossdesk/releases/download/v{version}/crossdesk-win-x64-v{version}.exe',
	],
});
