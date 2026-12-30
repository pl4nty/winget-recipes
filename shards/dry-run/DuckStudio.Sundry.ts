export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'DuckDuckStudio',
		repo: 'Sundry',
	},
	urls: [
		{
			url: 'https://github.com/DuckDuckStudio/Sundry/releases/download/{version}/Sundry.zip',
			overrides: {
				Architecture: 'x64',
			},
		},
		{
			url: 'https://github.com/DuckDuckStudio/Sundry/releases/download/{version}/Sundry.zip',
			overrides: {
				Architecture: 'arm64',
			},
		},
		{
			url: 'https://github.com/DuckDuckStudio/Sundry/releases/download/{version}/Sundry_Setup.exe',
			overrides: {
				Architecture: 'x64',
			},
		},
		{
			url: 'https://github.com/DuckDuckStudio/Sundry/releases/download/{version}/Sundry_Setup.exe',
			overrides: {
				Architecture: 'arm64',
			},
		},
	],
});
