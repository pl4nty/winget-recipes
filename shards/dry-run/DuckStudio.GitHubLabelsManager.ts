export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'DuckDuckStudio',
		repo: 'GitHub-Labels-Manager',
	},
	urls: [
		'https://github.com/DuckDuckStudio/GitHub-Labels-Manager/releases/download/v{version}/GitHub_Labels_Manager_Setup_v{version}.exe',
		'https://github.com/DuckDuckStudio/GitHub-Labels-Manager/releases/download/v{version}/GitHub_Labels_Manager_Setup_v{version}-EN.exe',
	],
});
