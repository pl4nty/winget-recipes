export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'autohandai',
		repo: 'squad',
	},
	urls: [
		'https://github.com/autohandai/squad/releases/download/v{version}/autohand-squad-{version}-windows-x64-setup.exe',
	],
});
