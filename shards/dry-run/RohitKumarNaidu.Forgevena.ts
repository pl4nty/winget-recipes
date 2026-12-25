export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'rohitkumarnaidu',
		repo: 'Forgevena',
	},
	urls: [
		'https://github.com/rohitkumarnaidu/Forgevena/releases/download/v{version}/forgevena-win-x64.exe',
	],
});
