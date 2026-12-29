export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'lucbruna',
		repo: 'SystenClin-',
	},
	urls: [
		'https://github.com/lucbruna/SystenClin-/releases/download/v{version}/Systenclin-v{version}-win-x64.zip',
	],
});
